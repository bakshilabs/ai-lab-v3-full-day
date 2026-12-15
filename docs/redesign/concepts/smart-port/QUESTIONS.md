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
