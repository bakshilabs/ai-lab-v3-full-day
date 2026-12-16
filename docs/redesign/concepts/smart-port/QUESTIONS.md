# Smart Port: questions from the builder of the port

These are the places where the direction and the briefs disagree with each other, or say nothing, and where the builder of the port chose the smallest thing that kept the work moving. Each one says what was done, so that the director or the owner can say whether it stands. The builder made no other choice of design.

## Choices made in the port that need a yes or a no

1. **The tower's balcony was widened into a terrace on the east side.** The closing's brief puts Marla and Finn on the balcony of the tower at night, with the port lit below. With the narrow balcony of the direction (a ring about 0.9 wide), the camera stood inside the glass room and the two people were seen from behind and on top of each other. The balcony is now the same narrow ring on three sides and a terrace about 3.8 deep on the east side, over the port. The mast moved to the terrace's south-east corner and the pennants were moved to match. Should the terrace stay?
2. **The terrace now stands in front of Port Rush's camera.** Port Rush's camera stands in the glass room and looks east over the port at sunset. Because of the terrace, about the lower half of that picture is now the terrace's floor, and Marla and Finn are seen from behind as they look out. The camera was lifted and aimed a little higher to show more of the port, but the floor still fills much of the picture. If the terrace stays, Port Rush may need its camera moved out onto the terrace, or the terrace may need to be shorter. This is a question of direction, so it was left.
3. **Long Stay's middle lane is kept free of boxes.** The message tube runs north through the yard along column 8. In the fog postcard, a stack of Long Stay boxes stood in that lane and hid Lofty. Column 8 of Long Stay now has no boxes. Is that right for the levels that count the boxes in Long Stay?
4. **The quay shed is a stand-in.** Crane Scheduler's camera stands "on the roof of the quay shed", but the quay shed is not among the landmarks of DIRECTION.md section 4. The demonstration places a plain roof under the camera (in `demo.js` only), and `layout.js` marks the place `quayShed` with a note. Should the quay shed be a landmark of the port, and what does it look like?
5. **How the lamps and the lighthouse answer a click.** DIRECTION.md section 11 says that lamps glow brighter for a moment and that the lighthouse winks. A lamp now glows brighter for 0.6 seconds and settles back, and the lighthouse flashes its lamp once while its beam sweeps half a turn. Both are the smallest form of what the direction says.
6. **The things that are evidence answer with a sound only.** The plug posts, the Port Board, the canisters, the job tags and the berth signs make a quiet sound under the pointer and do not move, because DIRECTION.md section 11 says that a toy never moves a target and never changes evidence. Is that right for each of them?

## Places where the briefs cannot all be met

7. **The sizes on screen that are not possible from the camera the brief gives.**
   - Crane Scheduler: the camera must see all three cranes and all three berths, which puts it about 35 units from the rail. From there Lofty in the cab of crane B is about 4 pixels high (the brief asks 70 for its face), and Jonah on the ladder of crane C is about 29 pixels high (the brief asks 150). Both can be seen only in a closer view, which is a choice for that level's builder.
   - Where a brief asks a size of an agent's "face" (Lofty 220 in Hand-off Debugger, Tally 200 in Container Sort), the port measures the whole agent, because a face of that size would fill the screen. The measured sizes are in each postcard's `measures.json`.
   - Container Sort: Tally sitting on the straddle carrier, which is 6.6 units high, cannot be 200 pixels high in the same picture as the box on the turntable. In the postcard Tally stands beside the carrier.
   - Agent Jobs: the five agents in a row are each 203 to 239 pixels high at 1280 by 720 (the brief asks 240), because all five, Marla and Finn must fit in one picture. At 1366 by 768 three of them reach 240.
   - The opening: Finn is 216 pixels high at 1280 by 720 (the brief asks 220) and 234 at 1366 by 768.
8. **The light in Agent Jobs.** The brief wants the light to come from the sea on the right, but the Port Board is on the tower's landward wall. With the camera facing the board, the sun at 07:30 is behind the camera and the shadows fall away from it.
9. **Atlas in the opening.** The brief puts Atlas "at the foot of the tower at left", but its camera looks east with the tower behind it. In the postcard Atlas stands at the left on the quay near the tower's end of the port.
10. **Tally's hut** stands in the middle of Long Stay, where the direction places it, and so it is close behind the pads in the Hand-off Debugger's view.
11. **Port Rush's hospital and River Steps** lie to the west, behind a camera that looks east, so they are not in that picture. The level will need to show them another way, for example through the spyglass.
12. **The closing's flag.** The house flag at the top of the mast is above the top of the closing's picture. The pennants that run from the mast are in the picture.
13. **The closing's Finn sits on the terrace rail's lower bar.** In the picture he reads as sitting on nothing in particular, because the rail is thin. A level may want a bench or a box for him to sit on.

## Points carried over from the proof of the results

14. `sim.js` gives Port Rush a list of figures (`rushFigures`) so that the level's builder can check that each of Florence's sentences carries the result's own figures. This is an addition for checking only.
15. In Container Sort, when the Cold Row is full and the child answers "Put box 20 in Long Stay", box 20 goes to Long Stay and its yoghurt goes warm, as the brief says.
16. In Agent Jobs, the rule that a cold box goes warm applies only when at least 3 boxes got through, because a box that never left the ship cannot go warm. The brief does not say this in so many words.

## Points from the builder of Agent Jobs (15 December 2026)

17. **The size of the tags.** The brief asks for tags of 150 by 64 pixels. Nine tags on Atlas, the rack's tags and one column for each of four agents and Marla cannot stand side by side at that size in a picture 1280 pixels wide. The tags are 116 by 84 pixels, with 12.5-pixel words in up to five lines and a small picture beside them, so that every sentence can be read whole. Atlas and the "Nobody yet" rack show their tags in up to three columns of three, and each agent shows one column. The columns stand under the owners' faces and are pushed apart just enough that none overlaps another or leaves the picture.
18. **The free hooks.** A free hook shows only while a tag is held or chosen, as a small yellow plate with a brass hook. Atlas and the rack have nine hooks each, so only their next free hook shows, to keep the picture calm.
19. **"Nobody yet".** The 3D sign on the rack stands at the very left of the picture and is mostly hidden, so the rack's name is also written in white words with a thin dark edge above its column of tags.
20. **The cab view.** The brief's cab view from the west end of the quay looked through the legs of crane A. The trial hour is seen from high over the water beyond the booms of cranes A and B, looking inland over Sea Otter, the pads, the yard, the gate and the clock tower (`CAB_CAM` in `levels/1-agent-jobs/scene.js`). The agents are small in this view; the plates with their names and the spyglass carry the detail.
21. **Finn.** Finn sat on a bollard in front of Marla and hid her, so his bollard was moved further right; he is now mostly out of the roll-call picture.
22. **The white words of the result** stand at the top left of the picture, beside the map button, rather than beside the gate, because at the gate they lay under the plates.
23. **Plates on piles of boxes** carry a picture of boxes and no name; plates on agents carry the agent's name in white words underneath. Plates that would cover each other are pushed apart.
24. **The earlier try in small.** The row of owners from the try just before stands in small above the row of the try on show. Each try also has a button in the band that shows it large again.
25. **Atlas's guess on its hand-off card.** In "What Atlas did", Atlas's guess about box 05 is a grey circle with a question mark, not a tick, because the guess sent the box to the wrong row.
26. **The hand-off card's titles** follow DIRECTION.md section 3: "What Atlas was told", "What Atlas did", "What Atlas told Rumble". The next agent for each owner is Beacon to Lofty, Lofty to Tally, Tally to Rumble, Rumble to Priya, Atlas to Rumble and Marla to Tally.
27. **"Put everything back"** is a smaller yellow button beside "Run a trial hour".

## Points from the builder of Container Sort (15 December 2026)

Where the brief is silent, the builder chose the smallest thing that works. Each of these needs a yes or a no.

28. **The order of the levers.** The five levers stand from left to right in the order in which their tracks leave the turntable as the child sees them: Cold Row, Fast Lane, Long Stay, Safe Bay, Ship Row.
29. **The colours of the rows.** Cold Row is light blue, Fast Lane green, Long Stay violet, Safe Bay coral red and Ship Row dark blue. Each lever's edge, its track's two edges and its lane sign share the colour.
30. **The lane signs** stand on tall posts beside their tracks, at different heights, so that every sign can be seen above the box and none hides another or "Send the lorries".
31. **Tally stands beside the turntable at the left, on the near side**, not on the straddle carrier over the far side (point 19 above gives the reason). It stands just right of the slip, so that the slip does not hide it. While the ship's list is shown beside the slip, the list covers Tally for those seconds.
32. **The camera of the turntable view** is a little higher than a child's eye (`TURN_CAM` in `levels/2-container-sort/scene.js`), because the message tube runs along the quay between the camera and the turntable; from a lower camera the tube crossed the middle of the box. From this height the tube runs along the bottom of the picture behind the frame of levers, and it still crosses Tally's base and Finn's legs.
33. **Finn is 187 to 204 pixels tall, not the brief's 230.** Nearer to the camera his feet leave the bottom of the picture, and further right he leaves its edge. His desk stands to his right.
34. **The arrows** stand at the two ends of the frame of levers, at the foot of the turntable, so that they cover neither Tally nor the box.
35. **The level has its own small tube station** on a post at the right edge of the picture, with "Ask the ship" over it. A canister leaves it along the port's main tube for the ship.
36. **Two markings the port does not draw** were added on the level's boxes: a second orange diamond on one end of a box to keep apart (the brief asks for one on a side and one on an end), and the word "Hospital" beside the blue cross on box 17.
37. **No fridge hum.** The port has no hum sound, so a box's fridge unit turns its fan but makes no hum.
38. **The clock of the test** is shown as white figures in the top right corner of the gate view, besides the tower clock in the picture.
39. **Choosing which box comes back from a row.** When a row holds more than one box, a click on its lane sign shows small yellow plates with the boxes' numbers above the sign, and the child clicks one.
40. **"Send the lorries"** stands at the top of the picture on a small barrier, as the brief says, although the builders' rules put a button that moves the story on in the band. It has the turning outline.
41. **No pause during the test.** The test is about 10 seconds after the camera's two-second move, and about half that when run again.
42. **The boxes of the result** stand in a row to the right of the gate with their doors (and numbers) towards the camera, each with its yellow plate above it and the teal dashed ring round it. The rings are hidden while a hand-off card is open and come back when it closes.
43. **The box sent to the wrong row in the test** (Jonah's scene) slides away on its own; Tally does not carry it.
44. **The shared yard's three boxes in the Cold Row** are hidden in this level, because here the Cold Row holds box 03 and the boxes that the child sends to it.
45. **The yellow buttons placed over the picture do not grow on hover**, they only lift. The shared hover growth also scaled their placement and threw them about 60 pixels sideways. The proper repair is in `HANDOVER.md` (Container Sort).
46. **Tally's bubble may lie over the top third of the box**, where no marking is drawn.
47. **The discovery "Improving" (`sort.correct`)** is given on the first result in which a box whose slip the child stamped went on in good order. In the brief's sample path this is the first result, because box 19 was stamped "Keep apart".

## Points from the builder of Crane Scheduler (15 December 2026)

48. **The camera cannot meet every line of the brief at once.** From a camera at about the height of the cabs, the booms reach towards the camera and stand high in the picture, so the rail sits at about two thirds of the way down the picture and not at its middle, and the cabs sit close below the strip at the top. The camera stands a little above the cabs (12.5 against about 15 for the cab floors is close, but the shed roof under it is lower, 10.9), looks a little down, and is turned about 5 degrees to the west so that the West berth is clear of Marla and Finn. Each crane is about 415 pixels tall with its boom; its cab has sky behind it.
49. **Lofty and Jonah cannot reach their sizes in the main picture.** From this camera Lofty is about 25 pixels tall and Jonah about 25 (the brief asks 70 and 150), as port question 7 already says. Lofty stands on a small grating behind the cab of crane B, facing the camera, and is shown large in the spyglass whenever it speaks, yawns or lowers its flag. Jonah is shown large in the spyglass when the sign on crane C is opened.
50. **The quay shed** is a plain stand-in roof under the camera with a small wing at the right, where Marla, Finn and the tide board stand (port question 4). The tide board is the port's own, carried up to the wing and made smaller, so that the spyglass at the top right never covers it.
51. **A digital clock of the level's own** stands on a tall post on the apron at the left, because the tower clock is out of the picture. It shows the hour in figures and flaps to the next hour.
52. **The yard is cleared** (`yard: 'clear'` on the port), because the stacks of boxes on the apron stood between the camera and the rail and hid the East berth.
53. **A load** is a block of four of the port's boxes on the deck; a lifted load is set down behind the rail and rolls away north out of the picture, so that no pile grows on the squares the cranes must stand on.
54. **The things that can be clicked in the picture** (the tide board, the sign on crane C, the buffers between A and B and between B and C) each have a yellow-edged frame laid over them. Each crane that can be moved has a yellow ring round the lower part of its cab, and the squares the chosen crane can reach become yellow plates.
55. **The next press before the first move.** The brief puts the outline on the tide board first and on "Work this hour" once all three cards are opened or a crane is moved. Between the first and the third card the outline moves on to the next unopened thing (the sign, then the buffer between A and B), which the brief does not say.
56. **A crane pressed against its neighbour** stops one place from it; when the pointer goes on beyond that, a soft clang sounds once and the buffer's card opens.
57. **The Port Board's strip** is shown as rows of figures on the port's flap board, one row for each hour ("10:00  A M1  B M2  C E2"), seen in the spyglass, because the board can hold only words and figures.
58. **The three paper lists** are shown both as three pinned papers in a row at the top left of the screen during the first pages and as three small papers on the Port Board in the spyglass, which fall away when the child's plan goes up.
59. **The hour sentence when more than one crane had nothing to lift** names them all ("crane A and crane C had nothing to lift") on the brief's own pattern. When no load was lifted it says "lifted no loads". See `game/NEW-WORDS.md`.

## Points from the builder of Hand-off Debugger (15 December 2026)

60. **Lofty stands on the ground** at the foot of crane B, beside the pads, and not in its cab, so that its canister and its face can be seen at the crane stop.
61. **Tally and Beacon are small at their stops.** Tally sits about 7 metres up on its carrier and Beacon on its mast, so neither can be large in the main picture. At the hut and at the mast the round spyglass at the top right shows that agent's face close up while the child is there.
62. **The boxes on the pads face north**, with their numbers towards the tube, and they stay under a grey veil until Finn has looked at that pad.
63. **Priya's lorry is a flatbed.** The port's lorry has doors only when it is a van, so at the end Priya waves instead of shutting the doors.
64. **The three test boxes stand on top of the boxes already on the pads**, so the pads do not have to be cleared first.
65. **A collar or a spanner plate can be pressed only from a stop that sees it.** From any other stop it is not shown.
66. **The test of one hand-off stops once mending starts.** After the "Lofty to Tally" test card is closed, the collars no longer open.
67. **The test step begins when all four canisters have been opened and pad 3 has been found.** Florence's line about the tests comes then.
68. **Florence's and Marla's lines that end in a comma in the brief** are shown with a full stop.
69. **Marla's own tag** shows a picture only, with no words.
70. **A test of one hand-off is shown as two canisters going through the tube** for about 5 seconds; the boxes are seen only in the replay on the card.
71. **Crane A was moved from M1 to W2** for this level, because its leg stood in front of Beacon's mast in the mast stop.
72. **The lorry waiting at the gate was left out** (`lorries: 0`), because it filled the gate stop's picture.
73. **The walking signs are fixed in the bottom corners** of the picture, because the sign that followed the walk lay over a canister's cap.
74. **The camera for the test of three boxes looks down from the quay edge** at about 6 metres, because at eye height the test boxes, two high on the pads, filled the picture.
75. **The plug picture is seen from the yard side, looking towards the quay**, with Tally's carrier behind pad 2, because from the quay edge crane B's leg stood in the middle of the picture.
76. **The proof box comes down on pad 1**, as the code first had it, while the plug is beside pad 2. The brief does not say which pad.

## Points from the builder of Port Rush (level 5, 15 December 2026)

77. **The terrace on the east side of the glass room is left out in this level, and the room's east window reaches nearly to the floor.** From inside the room the port's 0.85-metre sill, the terrace's floor and the block under the terrace hid the whole quay (item 2). The level keeps the port's files as they are and, only in its own scene, hides the east rail and the block under the terrace, cuts the terrace's floor at the window, lowers the east sill to a step of 0.2 metres and lengthens the east mullions down to it (`narrowBalcony` and `lowWindow` in `levels/5-port-rush/scene.js`). The narrow balcony along the north and south sides stays.
78. **The camera stands about 2.5 metres from the east window at a child's standing height and looks east, a little north and about 20 degrees down.** Marla stands at the window a little left of the middle and Finn kneels on his stool at the right. Both are between the board and the spyglass, because the board covers the bottom left and the rack the bottom right. Marla is about 400 pixels tall and Finn about 300.
79. **Crane A stands about 9 metres in front of the tower, in line with the camera.** At the West berth it belongs to the brief's evening (Puffin has cranes A and B), so it stays where the port puts it, but its boom crosses the middle of the picture and its legs frame the view. This comes from the tower standing at the west end of the crane rail. A camera higher than the room, or crane A further east, would free the view; neither was chosen without the director.
80. **The haze of 17:30 is lighter in this level (0.6 of the port's own thickness).** At the port's own thickness the far quay and the East berth were faint from the tower.
81. **The River Steps and the hospital are shown in the spyglass** while the medicine is carried and the boat crosses, and when it reaches the hospital (item 11). The second picture of the result strip is the moment at the River Steps when the medicine came ashore before 19:30, and otherwise the picture of box 50 at 18:40.
82. **The notes stand above their canisters** in the rack, and roll up into them at the result, so that the four white lines stand clear.
83. **At the result the clock, the wind gauge and the medicine's white words are taken away**, because the result's own first line says the time, and the first shift's strip needs the space when two shifts stand together.
84. **The first shift in small stands above the new one as a row**: its three pictures at 100 pixels wide and its four lines in one column beside them.
85. **The marks beside the result lines are the kit's round marks**; the cross is a grey circle with a white cross, which at a glance looks a little like a close button. They are the same as in the earlier levels.

## The opening (levels/0-opening)

86. **The camera of the toy is raised to 3.4 above Roll-call Square, not at a child's height.** At a child's height (tried at 1.45, pictures `levels/0-opening/pictures/test4` and `test6`) the choked yard's boxes and Atlas hide the yard and the gate, so the four places cannot all be seen. At 3.4, looking east and a little down (`QUAY_CAM` in `levels/0-opening/ride.js`: eye -33, 3.4, 7; looking at -4, -0.5, 5; field of view 50), all four rings stand apart, but Marla and Finn are smaller than the brief asks: Marla about 215 pixels (the brief asks 300) and Finn about 152 (the brief asks 220). Atlas is about 384 (at least 280). Bringing Marla and Finn nearer puts their legs under Florence's band. The four places were put first. Should the camera stay, or should the people be larger at the cost of the places?
87. **Atlas stands on the square at the left, not at the foot of the tower** (as item 9 says for the other levels); the tower is behind the camera.
88. **A shed with a roller door is the level's own furniture**, behind the camera at the left, so that the four new agents have a place to come out of in "Meet the team". The brief does not say where they come from.
89. **Crane A stands at the West berth's first place (W1)**, the port's own place for it; its legs frame the right edge of the picture.
90. **The dive turns the camera in its last second.** The brief asks for north at the top until the last second, and for the camera behind the boat, which leaves Florence's jetty heading south down the river. So the camera turns about 180 degrees in that second (the play measured 53 and 81 degrees in one second during the dive, against the ride's limit of 40). The ride itself turns at most about 32 degrees in a second and passes `checkPath()` and `compareCamera()`.
91. **The ride camera is 14 above the water and 14 behind the boat** (at 6.5 a tree on the river bank filled the picture). This has not yet been seen in a picture (see HANDOVER.md).
92. **The water bus stops at -19, 20.2 in the harbour**, west of Sea Otter's berth, heading north.
93. **Atlas shows its "oops" face with a small wobble** when its lamp points at a place with nothing to do; there is no shrug.
94. **Each count stands under the ring of its place**: the boxes on the ship under the harbour mouth, the boxes on the quay under the crane, and the boxes at the gate and the lorries in the line under the gate, one above the other. The ship's count counts only the ships in the picture (Sea Otter from the start, Puffin once it is in sight).
95. **Florence's first sentence of the toy stays until the first of her two toy sentences**, which are tied to the first lift while a lorry waits and to Puffin's horn at 06:20.
96. **Box 07 is lifted last of Sea Otter's boxes**, so that in most plays it is still on the ship when Finn points at it; Finn points at it wherever it stands.
97. **For the house flag the camera does not move**: the mast is behind the camera, so the flag is seen on the crane cabs and the agents, and the flag plates stand in one row across the picture.
98. **The heron of the direction is not built** in this level.
99. **Music belongs to the joined game**; the level plays only the port's sounds and the harbour's air. There is no sound in `port/port-sound.js` for the boat's hum, the beam's sweep, a lorry pulling away or the carrier's trundle, so those four make no sound of their own; a click on a place plays the lever and a soft tone, the door of the shed creaks, Puffin sounds its horn and the end of the toy sounds the foghorn.
100. **The level's server port is 8910**, as the builders' task says; the brief says 9101.

## The closing (levels/6-closing)

101. **The camera has three places.** Beacon's mast stands about 3 metres south of the balcony and 16 metres below it, and the hospital is to the west behind the glass room, so no one view from the balcony holds the lit port, Beacon's lamp and the lamps across the river. The closing therefore keeps the brief's balcony view (looking east over the rail) for every step up to the photograph, glides in 1.6 seconds to a view leaning over the south rail and looking down at Beacon and the water for the lamp, and glides again to a view from the north-east corner of the balcony looking west over the river for the end (`VIEWS` in `levels/6-closing/scene.js`). The lamp and end views have not yet been seen after their last change (see HANDOVER.md).
102. **Finn is not in the end view**, because the glass room stands between the balcony and the river; he turns to look at the near blue lamp, but the child cannot see that.
103. **The near blue lamp stands on a small white building of its own on the far bank, just north of the hospital**, because a lamp on the hospital's own roof was hidden by it. The far lamp stands high on the skyline to the north-west.
104. **Finn sits on a small wooden crate** at the rail, as in the earlier levels (item 13), not on the rail's lower bar.
105. **The mast and its pennants are the port's own.** From this balcony view the string of pennants runs close in front of the camera along the east rail, so large dark pennants cross the top left of the picture; the mast and the flag are outside the right edge. The port's files were not changed for this.
106. **Question 1's three picture answers stand in a column**, each slip beside its name, by the level's own style sheet (`.cl-q1q`), so that the slips' words are large enough to read; the shared question code lays picture answers in a row.
107. **The number of boxes in Container Sort is taken as 11** for sentence 48 (the brief's own sentence says "11 of 11"; the writer assumed 5).
108. **The photograph closes on a click anywhere else, and that click starts the lamp step.** The canister can be opened again during the lamp step while the balcony is still in view; once the camera has moved down to Beacon it is no longer in the picture.
109. **Florence's "Thank you. Those were my three questions." stands for 2.4 seconds** after the third question, and is left out when the questions are skipped.
110. **Records for checking:** `?record=sample` is the port's ready-made record; `?record=poor` gives every level its poorest result (the agents decide everything in Port Rush, no stamped line, Atlas as owner, two ships missing the tide); `?record=asked` asks about everything in Port Rush. Without `?record` the child's own record is used, level by level; a level with no record shows the shared empty card, and the photograph and question 1 use the ready-made flag and contents when the opening was not played.
111. **The card's title is filled in** in `port/discoveries.js` with sentence 32 of `WORDS-WRITTEN.md` ("The box that fits everywhere"); it was empty, and the closing is the only place that shows the card.
112. **The closing's server port is 8910**, as the builders' task says; the brief says 9107.

## The joined game (game/)

113. **The opening's board (0) stands on the water bus stop**, where the ride ends, and shows only once the opening has been played; a new game opens the opening by itself, at its title screen. Played again from its board, the opening starts at the ride (`at=ride`) and offers its own "Skip the ride".
114. **After the opening the game goes back to the port map**, with Agent Jobs' board carrying the turning outline, instead of going straight into Agent Jobs. The opening's last button keeps its own words, "Give out the jobs".
115. **The close look** (the Port Board, and box 07 while it stands on pad 2) is a click on the thing itself in the picture, with no yellow plate, because it is a toy and not a step; a click anywhere else takes the camera back.
116. **When Container Sort and Crane Scheduler are open together, the turning outline is on the first of them** (Container Sort), as the direction's rule of "the first board that is open and not yet played" says; Florence names both.
117. **A played board, and a board not open yet, show only their number** (and the green tick when played) until the pointer is on them; only the next board shows its name all the time. With all seven names showing, the boards covered each other and most of the port at 1280 by 720.
118. **The map's camera** looks down from the south-east, over the water, at the west half of the port, where the boards of levels 0 to 4 stand (`MAPCAM` in `game/game.js`). The east cranes and the yard are partly outside the picture. The boards of Port Rush and of the closing stand by the tower's top: Port Rush's on the tower's east side, the closing's by the glass room.
119. **Marks on the port map that are not built:** the agents' job tags on their posts, Atlas trundling, the Cold Row's green lamps, the stamp marks on the slips, the hospital's lit windows, and the six-picture strip on the Port Board (the board shows the child's crane plan as rows of figures instead).
120. **Music:** the owner has not chosen music for Smart Port. The port map and the opening play Flowerbed Fields, Agent Jobs Summer Park, Container Sort, Crane Scheduler and the closing Summer Sunday, Port Rush the eight-bit piece a little quieter, and Hand-off Debugger has none, because its fog has its own sound.
121. **The port map thins the sea fog.** At the map's light for "fog" (after Hand-off Debugger, 16:00) the port's own fog, made for views from inside the port, turned the whole map white from the map's height. The map keeps the fog's colour, its halos and its lit lamps, but limits the fog's thickness (`MAP_FOG` in `game/game.js`), so that the port shows through a mist. The same limit makes the sunset map a little clearer.
122. **Hand-off Debugger's board stands on the east side of Tally's hut**, about 4.6 units from it, because with its name showing it covered Container Sort's board when it stood closer. In the whole play `w6` it still touched Container Sort's board, and Container Sort's board, with its name showing, touched the opening's board. A change to 6.4 units east and to Container Sort's board one unit higher was refused by the Mac's safety check and is waiting in `HANDOVER.md`.
123. **The Port Board cannot be reached on the map.** The direction lets the child look closely at the Port Board from the map. From the map's camera the board, on the east wall of the tower's base, is seen almost edge-on and lies under the boards of the opening and Agent Jobs, so no point of it can be clicked without hitting a board (run `w7c`). Before this was found, the play's click landed on the opening's board and opened the opening. Either the map's camera, or the places of boards 0 and 1, would have to change; that is a decision for the director, and nothing has been changed. Box 07's close look has not yet been played (`HANDOVER.md`).
124. **The play gives the levels' long waits four minutes inside the joined game.** Agent Jobs' third trial hour took 80 seconds by itself and more than 90 seconds inside the joined game on the busy Mac, at speed 2; the level's own script waits 90 seconds. The joined play now waits up to 240 seconds. The level itself was not changed. Whether a trial hour that long is right at full speed is for the level's builder to check.
