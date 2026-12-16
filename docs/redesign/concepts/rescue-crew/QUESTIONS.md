# Rescue Crew: questions from the builder of the valley

Where the plan was silent or could not be followed exactly, the builder of the shared place chose the smallest thing and wrote it here. Each item says what was chosen. The director or the owner may change any of them; none is a new design. The owner's own questions are in `QUESTIONS-FOR-OWNER.md` and are not repeated here.

1. **The station is longer than its squares.** The station is 17.6 units from west to east, a little more than the three squares the map gives it, so that the bays, the Call Room and the stair fit side by side. The tower stands over the middle of the building rather than at one end. Nothing else had to move.

2. **The tower's view cannot hold the bakery, the pond and the bridge at once.** From the lantern room the camera faces east-north-east, with the bakery on the left and the stone bridge on the right. Mill Pond lies behind the tower, so it is not in the opening picture. A level could turn the telescope towards it.

3. **The Call Room's glass front looks south, not east.** The station faces south down Beacon Hill towards the valley, as the map has it, so the Call Room's glass front looks south. The brief says east. The view through it still shows the yard, the road down the hill and the valley.

4. **The rails' names and numbers are painted on.** The names and numbers on the Call Room's rails are drawn into the picture. A level that needs them as words a child reads should put its own label on the page instead.

5. **The bus is teal-green and cream.** The plan gives the bus no colour, so it takes the green of the island's buses with a cream band and the crew stripe.

6. **The discovery sentences are empty.** The ledger in `valley/discoveries.js` has every event with its id, level, points and kind from the briefs, but its sentences (W50 to W81 in `WORDS-NEEDED.md`) are not written yet, so they are empty strings. The shared discovery module warns about empty sentences until the writer's `WORDS-WRITTEN.md` exists and the sentences are filled in. The module was not changed.

7. **The builder's port is 8911.** `valley/shoot.mjs` serves `docs/` on port 8911, as given in the builder's brief.

8. **Mill Lane's place.** The plan names Mill Lane and its fallen tree but does not say where it runs. It was put as the lane that leaves the road at square (14, 9), runs west along row 11 and ends at the mill and its wheel at square (7, 12), beside Mill Pond (`ROADS.mill` in `valley/layout.js`).

9. **Mrs Kaur and 3 Pine Row in Resource Board.** If nobody is sent to 3 Pine Row, Mrs Kaur fits the battery at 12:55. In `day.js` the place still counts as waiting at the end of the first hour, because nobody from the station helped it. The brief does not say which way to count it.

10. **The "poor" sample record.** `record.js` can make a sample record of a careless day (`sampleRecord('poor')`), for testing the closing level. Which answers make it up is the builder's reading of the closing's brief, not something the brief sets out.

11. **The rooms in the Crisis Command picture are smaller than asked.** The direction asks for each room to be about 600 by 250 pixels in that picture. For the whole station to fit at 1280 by 720, each room is about 370 to 570 pixels wide. A level could move closer to one room at a time.

12. **Some people may be smaller than the target sizes.** The picture area under the shell is about 530 pixels high, not 720, so a few people in the wider views are smaller than the heights the builder rules give.

13. **The tower's stove and windows.** The stove was moved to where the camera can see it, and the lantern room's windows were made almost floor-length (with a rail at hip height) so that the valley shows through them from the camera's height.

14. **The day book keeps ids.** In the record, each line of the day book keeps the ids of what it is about (places, people and slips), not words, so that the closing level can write its own sentences from them.

15. **The need card's windows wrap.** With the 14-pixel smallest text, the time windows on the need card at its smallest size wrap onto a second line rather than being shortened.

16. **Tally's dial.** Tally's gauge is round with a needle, so at a glance it looks a little like a clock face. It is a gauge, not a clock, so the digital clock rule does not apply, but the director may prefer a bar.

17. **The sample pictures of the final round were not rendered.** The Mac refused the last render command (see `HANDOVER.md`, item 3). The newest pictures are in `pictures/test4/`, made before the last changes to the cameras, the people's places, the haze, the snowflakes and the tower windows, and the cards sample has never been rendered.

## The Big Snow (levels/0-the-big-snow), from its builder

Where the brief is silent, the builder chose the smallest thing that keeps the level moving. Each choice can be changed.

1. **Cream scarves before a colour is chosen.** The crew wear cream scarves until the child picks a flag, and then the scarves take the crew's colour.
2. **Florence's step-4 sentence** shows after the child clicks a badge, not when the badges appear.
3. **The plough's flag** does not take the Smart Port colour; it stays the station's own colour.
4. **A game played part-way through opens on the world map,** because the valley map is not joined to the game yet.
5. **The pond's little flag** stands in the middle of the telescope's view of the pond, because the brief does not say where on the ice it stands.
6. **The dive from the map fades into the valley at dusk,** rather than flying all the way down.
7. **The snow in the yard** is a separate layer that grows during the night, so that the morning yard is deep in snow.
8. **The eye in the tower is higher than a child's,** so that the camera sees over the window sill.
9. **The stove is out of view** in the tower room, because the room's camera looks out of the window.
10. **The telescope's round view sits at the upper right** (at about 55 percent of the screen's width), not the upper middle, so that it does not cover Ife. It covers the bridge flag's ring, which sits underneath it.
11. **The five flags are a column at the left of the screen,** not flags hung on hooks in the 3D room.
12. **The bakery's source line has no small picture,** because the brief names none.
13. **The source cards show the times "18:00" and "6:00".**
14. **"Take a photograph" is not offered during the try-it page;** the child presses "Next" first. The level therefore counts more page presses (11) than the brief's seven.
15. **The station's flagpole** stands to the east of the station, turned so that its cloth faces the tower room.
16. **The badges** sit at the left of the sill, beside the flags.
17. **The last button, when the level is opened on its own,** goes to `../1-triage-desk/index.html`.

## Triage Desk (levels/1-triage-desk), from its builder

Where the brief was silent, the builder chose the smallest thing. Each choice is listed here so that the director can keep it or change it.

1. **Ringing back B and D on the second morning.** The sample path rings back B and D after "Try the morning again", but step 10 says the answers learned in the first morning stay on the cards. After the sample's first morning, B and D have no question marks left, so the tokens go back to the rack and Florence says W7 ("...click a token or a card."). Only the tree (E) has its own sentence from Sam. Which should win: the sample path or step 10?
2. **"Start over" (W84).** WORDS-NEEDED describes W84 as starting the level again, but the brief uses it for taking all six cards back to the desk. The builder used it for the cards, as the brief says.
3. **When the third discovery is given.** `triage.need` is given at the result when 3 Pine Row and Brook House are both on the Now rail and both cards were without question marks when the crew left (rung back, or learned on an earlier morning).
4. **The Day Book lines.** The level writes one line for each place in the order reached: `{ time, answer: null, about: <letter> }`. The brief names the Day Book but not its fields.
5. **Where Mr Finch's car stands for its round picture.** Bea's car is moved to the edge of Eco Town for that picture and put back afterwards; the map has no drive for Mr Finch.
6. **Mr Ade's ring-back.** The answer is shown with Mr Ade's own portrait, because the sensor lamp has no caller.
7. **The look of the six ringing things.** The shared station's telephones, radio and lamps are small and plain. The level stands them where their cards will lie and sizes each to about 104 pixels wide; the three on the step read as telephones, but the radio and the two lamps close to the seat look like dark boxes with brown domes. The shared valley could give them more shape.
8. **The tries buttons.** Each earlier try is a small still yellow button with a drawing of its three rails; its rails are shown as six small cards, with 3 Pine Row and Brook House in a warm colour. The brief does not say how the rails are drawn.
9. **Blankets.** Brook House's "blankets" state cannot be shown in the round picture because the shared people have no blanket; the lounge is only darker.
10. **The rails frame.** The level hangs its cards on a frame of its own on the page at the right of the picture (400 pixels wide), and hides the shared 3D rails, because the cards must be read on the rails.

## Search Drone (levels/2-search-drone), from its builder

Where the brief was silent, the builder chose the smallest thing. Each choice is listed here so that the director can keep it or change it.

1. **The flying camera.** Scout is seen from behind and above, about 22 degrees down, 27 units back and turned 13 degrees, and Scout's model is drawn 2.3 times its size so that it reads at that distance.
2. **Heron Hut is the level's own.** The shared valley had no hut at mark 3, so the level builds one (stepped roof with snow, chimney, a lit window, three pairs of boots and a sledge by the door). It also adds the deer, the heron by the warm pipe, the scarecrows and compost heap, and Jas and Ravi's sledge.
3. **The rings over the marks** are page elements placed over the 3D picture. When a mark is behind a hill or a building (tested against the scene every few frames) or off the picture, its ring becomes a yellow arrow along the bottom edge. Mark 4's ring is still drawn over a building near the car park in the opening view, because that building is not caught by the test.
4. **Lines over the trees.** Scout's order line, the footprints line and the tracks on the result map are drawn over the trees so that they can be seen, except the footprints line on the ground. The sled team's tracks are in the crew's colour from the record.
5. **Stop times on the result map** are the time the team arrived at each place (the time it was back, less half the trip).
6. **The heat picture stays on during the sled team's trips** if the child had it on when they pressed "Send the sled team here".
7. **The footprints ring** shows in both the camera picture and the heat picture.
8. **The photographs** are pinned down the left of the screen as small pictures. Only the newest one shows its line of words; the others show theirs when the pointer is over them.
9. **"Change the order"**, the third answer on the slip, needed a step in the shared `valley/day.js` (`{ change: n }`); see the report.
10. **The family scene.** The family stand in front of the door and the sled team stops beside them, seen from a little higher than the low look at the hut. This was the last change and has not been seen in a picture (see HANDOVER.md).
11. **The end.** The camera looks at Grandma Bea's car, with Bo moved beside it, before the last button.

## Resource Board (levels/3-resource-board), from its builder

Where the brief was silent, the builder chose the smallest thing. Each choice is listed here so that the director can keep it or change it. None of them has been seen in a picture yet (see HANDOVER.md).

1. **The camera** is the valley's own Map Room camera, unchanged. With it the Snow Table's white land is seen as a trapezium, narrow at the back and wide at the front, about 150 pixels deep, which is less than the brief's 360. The five places therefore stand in one row across the middle of the land, about 160 pixels apart, which bends the true map as the brief allows. `?cam=` moves the camera a little for checking only.
2. **The school hall** stands at the wide front right corner of the model, not in the row, because a sixth place in the row would leave the docks of neighbouring places touching. It and its groove are hidden in the first hour.
3. **The model buildings are the level's own:** small block models of Brook House (its windows cold until fuel comes), the bridge with the milk lorry, two cars and a drift (which clears), 3 Pine Row with Mr Ade's battery, the pavilion, the barn and farmhouse with six sheep (the roof whole, bent in the middle or down at one corner) and the school hall (its windows light up). The Snow Table's own tiny houses and road grooves are hidden, because they stand where the true map has them and would be mistaken for the places; its land, river and little firs are kept, and each place gets a short groove to its docks.
4. **The crew stand where the valley puts them** for the Map Room, with Bo and Nurse Lin on the camera's left of Captain Ife and Kofi and Juno on her right; the brief says "on her left", which may mean her own left.
5. **The truck's person is Captain Ife.** The brief says the truck is "the crew of four", who are not at the table, so Captain Ife speaks for them ("The truck cannot cross the fields.") and looks at the truck when it is lifted.
6. **A dock is yellow** for every place where the piece does something, including a comfort (the medic van at Brook House, Scout at the pavilion) and the plough at 3 Pine Row, which only opens the lane; it is plain wood where the piece can only watch (Scout at Brook House, the bridge hill and the farm). Putting Scout on a plain dock brings Juno's bubble with its two buttons; putting any other piece on a plain dock sends it back with its person's sentence.
7. **Two pieces at one dock:** a piece put on a dock that is taken sends the piece already there back to the tray.
8. **"Start the hour"** appears when three pieces stand on the model in the first hour, and when one piece does in the second hour (the brief gives the number only for the first hour; in the second hour only four pieces can be used and the sample path places two).
9. **In the second hour** the pieces go back to the tray (Trundle to its charging stand) and only the places that waited and the school hall have docks. The need cards of the places that waited stay on the shelf with their tag, and the other places show only their flags.
10. **The underside** shows above the piece as a panel of pale wood, with the piece's one line and small pictures of the places where its dock would be yellow. Only one piece is turned over at a time.
11. **The waiting shelf** is a column at the left edge of the picture, not on the table's own edge, which is not in the picture. Its cards are small (a picture of the place, its name and the first window), with the tag "Waited one hour" in the second hour, Mrs Kaur's line on 3 Pine Row's card when she fitted the battery, and the farm's roof line in the second hour.
12. **Florence's sentence after the hour** is held; Captain Ife's sentence at "told" is shown in her bubble and held. The facts and the mark stand at the top left beside the shelf, and the round pictures open at the top right.
13. **"Compare two plans"** opens over the picture with two small drawn models, each made of small pictures of the places, the pieces under them, a flag where a place was helped and its own small waiting shelf. The second model starts at Tally's plan in the first hour, and the two small yellow arrows go through Tally's plan and the earlier tries. A click on either model or outside them closes it.
14. **The pieces' small pictures** are painted once from the valley's own machine models, on a transparent ground, and the waiting figure is one of the valley's people painted in the colours of pale wood, sitting on a stool and looking down. The figure does not hold a watch, because the valley's people have no arm the level can move.
15. **The round pictures** are taken in the valley at the real place when the flag or figure is clicked. Who stands there follows the brief (the residents of Brook House, the drivers on the bridge hill or, after two hours, at Mrs Pell's hut with tea, Mr Ade at his door with Mrs Kaur or Scout, the three children at the pavilion, Farmer Wyn and the sheep, the school hall lit or dark).

## Override Room (levels/4-override-room), from its builder

Where the brief left a choice open or could not be met as written, the builder did the smallest thing and lists it here.

1. **The camera and the people.** The camera stands further back than in the postcard (field of view 50) and Captain Ife, Tally and Maple stand nearer the walls, so that the paper on the table does not lie over their faces.
2. **The wall clock moves** from the far left corner, where the slip would lie over it, to the far wall above Captain Ife. Captain Ife has no mug.
3. **The links wrap onto two or three lines.** The brief asks for one line at 16 pixels or more; three links side by side cannot do that at about 220 pixels each. The words were kept whole and the links made taller.
4. **The clinic's nurse and the power company** have no named person in the valley, so each has a plain portrait. The power company's answer is shown on note paper.
5. **Mill Lane's link 2** (Bo's plough log) has no "old news" stamp, because its time comes from the child's own Triage Desk result.
6. **Captain Ife's "Then ..." sentences** are held in her bubble until "Next" is pressed.
7. **The result** is laid out as the slip above a row of the stamp, the fact and the round picture, not side by side; the round picture is 340 pixels across and not 420, so that it does not cover the lever.
8. **"Finish" twice.** The summary after the third decision has its own "Finish", so the sample path has five presses of a move-on button and not four.
9. **The play uses port 8911,** not the brief's 8915, as levels 1 to 3 do.
10. **The reason discovery** ("You changed Tally's plan and named the report that was wrong") is given at Brook House when the first link named is a broken one; on the bridge's second try in the sample path the first link named holds, so it is not given there.

## Crisis Command (levels/5-crisis-command), from its builder

Where the brief left a choice open or could not be met as written, the builder did the smallest thing and lists it here.

1. **People in the whole-station view are about 95 pixels tall, not 150.** The view has to hold the four rooms and the tower's clock, so the camera cannot come nearer (this is the valley's question 11 again). In every room view and in the tower the people are 300 pixels or more.
2. **A wall clock in every room.** The brief says the time is "seen through the window" in some rooms; no window there shows the tower's clock, so small digital wall clocks were added in the Call Room, the vehicle bays and on the drone deck's wall. They all show the same time as the tower.
3. **Trundle charges in the hall beside the bays,** and the bay board was moved a little to the east, so that Trundle, its charger and the board can all be seen from the bays' camera.
4. **Where the vehicles are.** `day.js` gives only the truck's trips to the snowman and Pop Harris's time. The level makes the other trips from the answers: a vehicle leaves when the quarter after its answer passes and comes back one quarter later (the plough on the bridge hill and the search are away for two quarters), and Scout lifts for every look.
5. **A slip answered in a later quarter than the one it came in** is passed to `day.js` as a look: a sound slip becomes late, and so do the hen house with the truck crew and the bus by Mill Lane. The other slips do not change. "Send Scout to look first" on the hen house counts as "Look first". "Hold it back for now" and "Keep the children at school for now" leave the slip on its clip.
6. **The result is seen from the valley's side, nearer than the valley camera,** aimed at the middle of the twelve places, after the tower view with Captain Ife. The end goes back to the tower.
7. **Mr Finch's drive has no place of its own** in the valley, so its ring stands at the east end of Pine Row.
8. **The road lamps come on together,** because the valley lets a level light all its lamps at once but not one by one.
9. **The time beside a late place** comes from `day.js` where it gives one (Pop Harris, the bus); otherwise it is the end of the quarter after the slip's final answer.
10. **The tower's quarter button sits on the roof just under the tower,** not at its foot in the yard, so that it does not hide the rooms' door plates or the Map Room's clock.
11. **"Change it" without words.** The brief gives the bubble's question only for the sound slips; for the other slips the person's bubble holds only the two choices.
12. **At 17:00 a slip still waiting** (the look at Brook House comes back at 17:00) gets the same warning as an unanswered quarter before the tower opens.

## Lanterns on the Hill (levels/6-lanterns-on-the-hill)

Where the brief left a choice open, the builder did the smallest thing and lists it here.

1. **The small pictures on the debrief cards, the notes page and the question sheets are drawn in the block style as flat pictures,** not taken from the 3D valley. Only the picture of the valley at night is a real capture of the valley.
2. **The crew stand in a ring of their own round the brazier,** open towards the camera, instead of at their usual places in the yard, so that their faces are large enough and the Day Book on the crate can be seen.
3. **The three need cards in question 2 stand in the order the calls came in** (A, D, C).
4. **Florence's answer W34 in question 2** is used whenever the child's first round had the crew reach Mr Ade.
5. **The "What you did" card when there is no day book** names Crisis Command as the level to play.
6. **The button "Florence has three questions" keeps its words** even when fewer questions are asked (when a level was not played). Only the lead-in changes.
7. **The override line on the notes page** takes its time from the decision record of Crisis Command.
8. **The emblem on the Day Book's cover** is redrawn as a flat picture from the crew's emblem (snowflake, paw and lantern).
9. **The three jobs show by themselves after "Say good night",** without a further press, and each sign stands near its person; the row of signs is pushed apart so that no sign covers another.
10. **The sentence about the card still lying face down** is shown together with Florence's good night, as one held moment, when the fact card stayed closed.
11. **The small pictures stand centred in their cards with a margin,** because the edit that would have made them fill the card was refused by the Mac's safety check (see HANDOVER.md).

## The joined game (game)

Where the direction left a choice open, the builder of the joined game did the smallest thing and lists it here.

1. **The signboards on the valley map stand at chosen places on the screen,** found once by pointing from the camera onto the ground, because posts placed at the buildings bunched together round the station and their names covered one another. Each board turns to face the camera.
2. **The opening has its own signboard on the valley map,** so seven boards stand there, although the direction lists six levels for the map. The opening's board leads back into the opening, which starts at the world map once the crew is chosen.
3. **The Day Book stand on the valley map is not built.** The closing's Day Book is reached only inside the closing.
4. **The marks the levels leave on the valley are simplified:** the ploughed tracks run along every road; the sled track to Heron Hut is one straight ribbon; the bench where the person who waited longest sat has no words; the lanterns stand along the hillside road.
5. **The music of the valley map and of each level** is taken from the four pieces the owner chose for Eco Town: the map and the opening play Flowerbed Fields; Triage Desk and Crisis Command play Summer Sunday; Search Drone and Resource Board play Summer Park; Override Room plays the eight-bit piece quietly; the closing plays Flowerbed Fields.
6. **The last button of levels 0 to 5 inside the game says "Go on",** and the closing's last button says "Go to the world map" and goes there.
7. **The signboards are yellow (they can be pressed) and are lit evenly,** so that they still read as yellow at night; a board that is not open yet is bare wood with snow on top.
8. **The checks that the builder rules name for the joined game, `discoveries-check.mjs` and `quiz-check.mjs`, are not written.** The task named only `play.mjs`; the whole play checks the discoveries and the questions as it goes.

## Proud test, round 1 (the builder of game/PROUD-PLAN.md, 16 December 2026)

Points where an item of the plan could not be built exactly as written. Each waits for the design agent.

1. **Item 7, the docked tiles at 88 pixels.** At 88 pixels the docked tiles on the Snow Table lay on top of each other, because the places they dock at are only about 160 pixels apart. The tiles were put back to 74 by 54 pixels; the plough's blade, the truck's bars and the van's cross are drawn larger inside the tile instead, and each piece's name stands under its tile and wraps onto two lines when it is long.
2. **Item 4, the view of the bridge through the telescope.** The camera now looks along Bridge Road at the box drift (the same three boxes as the Override Room's drift), with Post 4 and Mrs Pell at the hut in view. The road's own groove cannot be told apart from the snow round it, so it is not certain that a child reads the picture as "the road is blocked". A darker road surface or a fence along it would make it plain; that is a change of look and was not made.
3. **Items 6 and 8, the Resource Board's mark and facts.** The plan puts the mark row and the facts cards just above the cards on the table. At that height they lie over part of Bo's face in `mark1` and `mark2`. Item 6 asks for every face to be whole; the two items cannot both be met at this camera. Nothing was moved further.
4. **Item 10, the night result of Crisis Command.** The rings now stand on stalks above the places and never touch, and the windows light one by one. The camera comes as close as it can while the twelve places still fit between the count line at the top and the two marks at the bottom; the places then fill the picture from about 290 to 870 pixels, not from 80 to 1200. Filling the whole width would put rings under the count line and the marks.
5. **Item 28, the Override Room's mark sentence.** The sentence now stands 12 pixels above the "Look first" plate in every decision. In the third decision (Brook House) the fact card has three lines and the stamp is tall, and the sentence then lies over their lower edges by about 15 pixels. There is no room between them and the plate for a line of 40 pixels; the fact card would have to be wider or the stamp smaller.
6. **Item 14, the last pictures of Lanterns on the Hill.** From anywhere near the fire the station hides the rocket stand, so the near camera of the last two pictures stands south-east of the fire, where the line to the rocket stand passes east of the station. Captain Ife, Grandma Bea, Mr Ade, Dot and Albert walk there while the three signs rise; the signs go away when the camera comes close, so that no sign covers a face (the plan keeps them in the lowest third, which is done for the far view). What is met: Ife's face is about 160 pixels high on the left while she speaks of the rocket stand; in the good night the fire, the crew round it, the tower with its clock and the top of the beacon's beam are in the picture, and four faces are whole and at least 120 pixels high (Ife, Bea, Mr Ade, Dot). What is not met: Albert stands partly behind Dot and is cut by the right edge; Tobi and Lila are hidden behind the grown-ups; Maple stands in front of the crew, not in front of everyone; the rocket stand's white light is in the picture but only about four pixels across, on the roof line of the bays; the beacon lamp itself is above the top of the picture. Six faces of 120 pixels do not fit beside the fire, the tower and the rocket light at once. The faces of Mr Ade and Dot are in shadow, because the fire is behind them. The job signs are now seen for about five seconds before the camera comes close, where before they stayed through Ife's words.
7. **Item 18, the valley map.** The camera is 1.5 times nearer, and the boards keep their size in the valley, so they are 1.5 times larger in the picture (making them 1.5 times larger again covered the station). Each name stands 6 pixels above where its board's turning outline is drawn, which is 19 pixels above the board, because at 6 pixels above the board the name lay across the outline. No board had to be moved.

## Proud test, round 2 (the builder of the "Round 2" part of game/PROUD-PLAN.md, 16 December 2026)

1. **Item 1, the faces in the last pictures.** With every grown-up at the nearest distance the plan allows (3.2) the five faces measure 78 to 98 pixels (Ife 98, Albert 95, Bea 84, Mr Ade 78, Dot 78, by the level's own `faces()` measure, the head without hat or hair), not 105. Tobi's and Lila's faces measure 36 and 30 pixels at the nearest distance allowed for the children (4.6), not 50. Reaching 105 and 50 would need the people nearer than the allowed range, which is a choice for the plan's author. Dot was hidden behind Albert at the plan's angles, so Mr Ade, Dot and Albert stand at 20, 30 and 43 degrees (each within 5 degrees of the plan's 25, 34 and 43); Albert at 47 went under the dark block at the right edge. Maple's legs are behind a block of snow, and Tobi stands in front of Maple's head.
2. **Item 5, Maple through the glass.** Maple now sits in the left pane, as far right as 430 pixels, but her ears reach about 275 pixels from the top, not below 300. The plan gives no value to change for this.
3. **Item 7, the heat picture at mark 3.** The window is now three soft steps and the chimney has its own smaller set of three, but `?at=heat-3` looks at the window from close below and the chimney is outside the picture, so "two separate soft glows" cannot be seen there. The camera is not part of the item.
4. **Item 8, the plough in the ride (not done).** Round 1's item 5 asks for the camera "ahead of the cab", but gives no distance, and the ride is drawn as one flat dark blue on this machine (`w-round1/L0/06-ride-2.jpg`), so no picture here could prove it. It needs a value for how far ahead, and a picture on a real computer.
5. **Item 12, the need cards in question 2 (not done).** The plan asks for Triage Desk's own small pictures. Those are drawn at play time by Triage Desk's scene and are not available in Lanterns on the Hill, which has its own drawn pictures (`pics.js`). The blue bar with a brown line comes from the card's 30-pixel picture strip showing only the top (the sky and the roof) of each drawn picture. Whether to bring Triage Desk's pictures across, or to show the middle of the drawn pictures, is a choice for the plan's author.
