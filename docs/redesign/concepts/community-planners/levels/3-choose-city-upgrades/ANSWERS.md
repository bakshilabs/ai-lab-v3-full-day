# Level 3, Choose City Upgrades: the designer's answers

Written on 23 December 2026 by a design agent that did not build the level, after looking at the careful path at 1280 by 720 at full size (`pictures/play-careful-1280-v7/`, eleven pictures), one season film and its sheets from the save path, and four test pictures of my own with another camera. The builder carries out each change marked **repair** exactly as written and makes no design decision of its own. Where a repair gives a test and the test fails, the builder stops that item, leaves it as it was and says what was in the way. Positions are for 1280 by 720. The rules headed "For every level" in the answers for levels 1 and 2 hold here.

## The proud test, answered from the pictures

1. **Is it long enough? Yes.** One year is about five minutes and a second year makes nine.
2. **Does it need more activities or scenes? No.** It needs its one scene to show what the child did.
3. **Am I proud of it? No, not as it stands; yes with fault 1 repaired.** The calendar, the tin, the cards with their coin tags, the forecast that comes true and the year sheet's whole sentences are sound and clear. But the street, which is the evidence for every choice, is seen from a place where the cars stand one behind another, the solar panels lie on roofs seen from below, the wind turbine is behind the easel and the bins are a small dark group. A child who pins three cards sees the calendar fill and the street hardly change.
4. **Am I impressed by the experience a child will have? Not yet.** I tested another camera, and with it the same level shows a bus and a shed arriving, panels on three roofs, a turbine above them and a row of cars that can be counted. With that I expect yes.

## The faults, each with its change

### A. The street

1. **The street does not show what a choice did. Repair, with a new camera. This matters most.** This level's builder adds one camera to `yard/cam.js`, as an addition that changes nothing for any other level: `across: { eye: [-15, 4.6, 21], at: [-1, 1.6, 8], fov: 38 }`. The camera stands on the far pavement of the Port Road, a little above a grown-up's head, and looks north-east at the front of First Street. `street.js` uses it in place of `CAMERAS.street`, for the whole level except the third page. The cameras `path` and `street` stay as they are. Nothing in the shared place is moved.
   - I proved this camera with the level's own code and no other change. The pictures are in `pictures/designer-camera-test/`: `D-spring-ask.jpg` (the bins stand clear from 490 to 670 across, five cars in a row from 740 to 1080 can be counted, the town's line with its lights crosses the sky), `D-autumn-order-wind-sun.jpg` (solar panels on three roofs; the turbine's hub at about 340 across, just clear of the easel), `D-forecast-compost.jpg` (the open sheet covers the cars and leaves the bins), and `C-autumn-order-bus-shed.jpg`, taken a few degrees further right (the bus and the recycling shed large in the middle).
   - After the change the builder takes every `?at=` picture again at both sizes and checks, in this order: every ring can be seen whole; no speaker stands in front of the thing they speak about; the rack and both sheets cover no ring; the bus, the shed, the compost corner, the bike shelter, the panels and the turbine can each be seen when built. Anything that fails is reported with its picture and not adjusted by eye.
   - The brief's sentences about the camera ("low on the river path, at the height of a child's eyes, looks east") give way to this.
2. **The wind turbine is nearly hidden behind the easel.** Answered by fault 1: from the new camera its hub and blades stand above the roofs just to the right of the easel. **No change to where it stands in the shared place.** If, after fault 1, any part of the hub is behind the easel at either size, the builder moves the camera's `at` by no more than 0.6 units towards the west and reports the picture.
3. **The cars cannot be counted.** Answered by fault 1. The nearest car in my test picture is about 200 pixels wide, inside the brief's limit of 260.
4. **The ring of the cars is partly behind the nearest car. Repair.** The cars' ring lies on the road on the camera's side of the nearest car, with its middle 1.6 units from the car's side, so that all of it is seen. The place to press stays the whole group of cars and the ring.
5. **A neighbour who speaks stands in front of the thing they speak about (picture 24: Marta covers the bins while she speaks of the cars). Repair.** Each speaker walks to a spot beside their own thing on the side away from the other two, and their bubble opens above them and covers none of the three things.
6. **Greta stands beside the easel through the whole level. Leave her;** from the new camera she is at the left beside her tin and covers nothing. She keeps her toy response.
7. **The seasons. Leave them;** blossom, full green, amber leaves and snow are four different pictures, and none is dark.
8. **The lights on the town's line are small. Repair.** Each light is at least 10 pixels across and white with a pale orange edge, never yellow. As found, at least six can be seen at once and they move; better, two; fine, none, and the line hangs still.

### B. The sheets

9. **The forecast sheet is a large pale panel with two boxes of about 50 pixels in it (picture 10). Repair.** The sheet keeps its place and size. Each box of the row is 120 pixels square, drawn by the same code as the street, and the "Also" row's face and picture are 64 pixels tall. The headings stay at their size. On the strips, "What happened" is laid directly under the forecast row with boxes of the same 120 pixels, so that the two can be compared box against box.
10. **The picture of the tin on the sheet is a small label in a teal outline (picture 10). Repair.** It is drawn as the tin itself, 110 pixels wide, with its coins inside at 18 pixels each and its label as on the easel. Nothing that only tells has an outline.
11. **The year sheet's twelve pictures are about 44 pixels (picture 31). Repair.** Each is 64 pixels square; the sheet grows downwards as far as 560 and to the left as far as 700 if it must. Its sentences stay as they are, at their size. Each tick, dash or cross is 18 pixels across in a column of its own at the right of its row.
12. **The year sheet's words. Leave them;** at full size they are 15 pixels, each row gives what happened before its mark, and the tin's row has no mark.

### C. Florence's band and the buttons

13. **"Pin it to spring" has the turning outline beside "Put it back" (picture 10). Repair.** Reading a second card before choosing is exactly what the level hopes for, so the game does not point here. The two buttons are the same size and both stay still.
14. **Nothing is outlined at the start of a season, and nothing tells the child that the three things can be clicked. Repair, without an outline.** While no sheet is open and no card is pinned for this season, the three rings rise and settle in turn, 0.2 seconds apart, every 6 seconds, until one of them or a card has been clicked in this season.
15. **Florence's sentences stay in the band while Greta, Wilf, Marta or Halima speak in a bubble (pictures 5 and 24). Repair.** While any bubble is open the band holds no sentence.
16. **Keeping a year in which somebody is unhappy says nothing. Repair when the words come:** Florence says W281 (new), held until "Next", as in levels 1 and 2. Until it is written the level behaves as built.
17. **The band's words and buttons. Leave them.** At full size the words are 18 pixels; the year sheet's three sentences with three buttons in one row can be read, and "Keep this year" rightly has the outline only when nobody is not happy.
18. **During a season's film the band keeps Florence's sentence about the card. Leave it;** it says what this season will do, and the film shows it.
19. **"Next" after each comparison. Leave it;** the child needs time to look at the two rows, and a press is the honest way to give it.

## The 17 points of `QUESTIONS.md`

1. The wind turbine: faults 1 and 2. The place is not changed; the level gets a camera of its own, added to `yard/cam.js` by this level's builder.
2. The far Old Engine drawn in this level for the third page: accepted. The page reads well.
3. The cars' ring: fault 4.
4. The street before spring in the light of spring: accepted.
5. The year sheet larger than the forecast sheet: accepted, and it grows again by fault 11.
6. The small sheets of earlier years to the right of the rack: accepted, provided they cover no ring from the new camera.
7. Rings hidden while a sheet is open, and the rack hidden during films and comparisons: accepted.
8. "Next" after spring, summer and winter, and "Let winter come" after autumn: accepted; fault 19.
9. The sheet of the season before as a short strip while its second box is filled: accepted. Its boxes are 64 pixels.
10. Keeping an unhappy year: fault 16, W281.
11. "Close" on an earlier year is a working word: it goes to the writer as W282.
12. The papers of the three needs carry no title: accepted. The pictures are enough, and Florence's page names the three.
13. The flower beds bloom from the season after the compost corner is built: accepted.
14. A child who comes back sees the sheet of the year that was kept: accepted.
15. The second half of a double click presses nothing: accepted.
16. "Pause" keeps its word while the film is held: accepted until the writer supplies the word for going on, which level 1 has already asked for.
17. The small sheets of earlier years are forgotten after the level is finished: leave it.

## To add to "For every level"

20. The camera is chosen for the evidence. Before a level is built, one test picture must show every thing that a choice can change, each at least 90 pixels across and none behind another; a camera that cannot do this is changed before anything else is drawn.
21. Things in a row are never seen end-on. Anything a child is meant to count is seen from the side.
22. A picture inside a sheet that stands for a state of the world is at least 64 pixels, and 120 where two rows are compared.
23. A person who speaks about a thing stands beside it and never in front of it.

## Round 2

Written on 23 December 2026 after looking at `pictures/contact-sheet-1280-across-films.jpg`. The new camera does what it was meant to: the bins, the row of cars, the panels and the seasons can each be seen to change, and the two sheets can be read. I am proud of this level now, with the one reservation in point 3.

1. **The parked bus hides part of the cars' ring. Leave it;** the rest of the ring and the car can be seen and pressed.
2. **The bike shelter's price tag touches the cars' ring while Marta speaks. Leave it;** it lasts as long as her bubble.
3. **The wind turbine is about 65 pixels across and a flag flies before its blade. Repair, only if it is simple.** If the shared place hands this level the turbine and the river path's flag as things it can reach, then in this level only the turbine is drawn 1.5 times its size, standing on the same spot, and that flag is not drawn. Nothing in `yard/` changes and no other level or the map is touched. If either cannot be reached without changing `yard/`, leave both and say so.
4. **Halima stands to the left of the pole. Accepted.**
5. **The recycling lorry stops partly on the far pavement and hides most of the cars for a few seconds. Leave it;** the lorry is the thing the child should be looking at in those seconds.
6. **Florence's sentence about a card the tin cannot pay for is no longer seen, because Greta's bubble empties the band. Repair.** Greta's bubble for this case closes by itself after five seconds, or at once on any click, and Florence's sentence about the card then stands in the band for as long as the sheet is open.
7. **The compared sheet hangs at 14 from the top; the calendar's three small pictures stay at 44 pixels; the panels are narrow blue strips. All accepted.**

## Round 3

**The turbine.** Putting the turbine and the river-path flag back stands; the turbine at 1.5 times its size is withdrawn, because its blades were cut by the top of the picture. No other change is asked for. One thing to check without a design decision: in the designer's test picture (`pictures/designer-camera-test/D-autumn-order-wind-sun.jpg`) the turbine at its shared size has its hub at about 345 across and 45 down, with every blade inside the picture and the flag beside it. In `pictures/shots-r2-1280/autumn-order-wind-sun.jpg` the tower runs off the top of the picture and no flag is seen, which looks like the larger turbine. If that picture was made after the turbine was put back, its size is not yet 1 and the flag is still hidden; set the size to exactly 1, show the flag, and make the picture again.
