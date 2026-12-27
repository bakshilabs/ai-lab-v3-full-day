# Level 4: Fault Chase

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W102 to W132 are in `../../WORDS-NEEDED.md`. About 8 minutes. Port 9444.

## What this level is for

Part 2: "Follow a bad robot action backwards to the true source of the error." Scoot does something daft, and the child walks the Chain backwards from the action, opens each stage, and decides from what went in and what came out whether that stage is healthy. The child finds that a stage can do its job perfectly and still pass a mistake along, that changing a healthy part makes things worse, and, in the second case, that one fault can hide behind another. The kind of play is detective work, slow and careful, one stage at a time.

## Place, camera, time and light

Sol 2, 19:20, in the Control Room. The room is lit by one warm lamp on the light table, with a dark window behind it showing the night sky and two small moons. It is dim, warm and readable. The camera stands at the near side of the table at a child's eye height and does not move in this level.

## Who is there

Commander Noor and Idris stand at the left end of the table, seen from the knees up, 300 pixels tall, lit by the lamp. Idris holds a torch. Emeka and Mei are seen in the window on the base, at the supper table in the Common Room. Scoot is seen there too, at the light switch.

## The arrangement of the screen at 1280 by 720

- **The five tiles** of the Chain lie on the light table in a row, lit from beneath, each 150 pixels wide and 120 high, with their middles at 300, 470, 640, 810 and 980 across and 460 down. From left to right they are the sensor, the data, the brain, the decision and the action, each with its picture and its name in dark words on the glass. A line of light joins them, with small arrowheads that point to the right, the way the data flows. Each tile has a yellow ring.
- **The look inside** stands on Keeper's wall board behind the table, from 210 to 910 across and 90 to 385 down. It is two framed panes side by side, each 330 wide and 270 high, with a broad arrow between them. The left pane is headed with the words for "what went in" and the right pane with the words for "what came out". Each pane holds a small live picture with the figures on its instruments, at least 18 pixels high, and no sentence; Florence's sentence in the band says what went in and what came out. Before any tile is opened the board is dark.
- **The window on the base** is at the right, from 930 to 1250 across and 90 to 330 down. Under it, from 340 to 385 down, are two round yellow buttons with pictures of two rooms; a click shows that room in the window.
- **The stamps** lie in a tray on the table at the left, from 40 to 190 across and 400 to 520 down: a teal stamp with a circle and a dot, and a red-orange stamp with a triangle. The tray has a yellow ring. The child drags a stamp to a tile, or clicks a stamp and then a tile. A stamped tile shows the mark in its corner, 44 pixels. A second stamp replaces the first.
- **Noor and Idris** stand between 20 and 200 across and 90 and 390 down, above the tray.
- **Florence's band** has, at the left of its tray, the still yellow button "Change this part", which acts on the stage that is open, and at the right end the story button "Repair the stage I marked", which is drawn only when exactly one tile carries the triangle.
- The top left 220 by 80 pixels is kept clear for the slip.

## The first case: the lights at supper

Scoot keeps switching the Common Room's lights off while four people are eating in it. The second symptom is that the Storeroom's lights are on and nobody is there. The line concerned is the one that watches whether a room has people in it, drawn in white with a footprint for its shape.

**What each stage shows when it is opened (`hab/chain-model.js`).**

| Stage | What went in | What came out | The truth |
|---|---|---|---|
| Action | Keeper's decision card: lights off in the Common Room | Scoot at the Common Room's switch, and the lights off | Healthy |
| Decision | The brain's answer: the Common Room is empty | The decision card: lights off in the Common Room | Healthy |
| Brain | The data at Keeper's inlet for the Common Room: no movement for ten minutes | The answer: the Common Room is empty | Healthy |
| Data | At the sensor's end of the pipe: movement in the Common Room | At Keeper's end of the pipe, on the Common Room's inlet: no movement | The fault. Two pipes are crossed under the floor, the Common Room's and the Storeroom's. |
| Sensor | The room itself: four people at supper | The sensor's window: movement | Healthy |

**What "Change this part" does.** Part 2: "Changing a healthy component can make the problem worse." This level has no running clock and no gauges, and it cannot be lost. Each change takes ten minutes on the clock, and the supper cools one step (the soup's steam thins; then Mei puts a lid on the pot; then Noor's lantern is lit on the supper table).

| Stage changed | What is seen |
|---|---|
| Sensor | The new sensor shows movement, as the old one did. Nothing else changes. |
| Data | Emeka goes under the floor and uncrosses the two pipes. The Common Room's lights come on and stay on, the Storeroom goes dark, and supper begins again. This is the repair. |
| Brain | A different card is put in. The lights in both rooms go on and off by turns. It is worse. "Put it back" appears. |
| Decision | Keeper is restarted. The chord of the base stops for five seconds and returns. The lights go off again as before. |
| Action | Scoot is sent to its mat and Emeka holds the switch on by hand. The lights stay on only while he stands there, and his supper sits on the table. "Put it back" appears. |

## The second case: Gerald's watering

Scoot has watered Gerald five times this evening. The saucer is full and Mei is holding Gerald out of the way. Gerald's line is green with a leaf for its shape, and its brain is a small Line brain of its own in Keeper's side slot.

| Stage | What went in | What came out | The truth |
|---|---|---|---|
| Action | The decision card: water Gerald | Scoot pouring | Healthy |
| Decision | The brain's answer: Gerald is thirsty | The decision card: water Gerald | Healthy |
| Brain | The data: soil at 1 | The answer: Gerald is thirsty | It looks healthy, because 1 is dry. Its line is set at 9, where it should be at 3, and that cannot be seen while the data says 1. |
| Data | At the probe's end: soil at 1 | At Keeper's end: soil at 1 | Healthy |
| Sensor | Gerald's pot: the soil is soaking, and the probe is lying on the rim of the saucer, out of the soil | The probe's window: 1 | The first fault. The probe has been knocked out of the soil. |

When the sensor stage is repaired, Mei pushes the probe back into the soil, and it shows 8. Scoot waters Gerald once more all the same. The tiles' stamps are cleared except the sensor's, which shows a small spanner. Opened again, the brain stage now shows 8 going in and "Gerald is thirsty" coming out, and the brain card is seen with its line at 9. Repairing the brain stage puts the line's yellow handle on the pane, and the child drags it. At 2, 3 or 4 Scoot stops and Gerald's saucer is emptied. At 5 to 8 Scoot still waters too often. At 0 or 1 Gerald would be left dry, and Mei says so (W129).

If the child repairs the brain first, the line is set as above, and Scoot still waters, because the data still says 1. The chase then leads to the sensor. Either order is a good chase.

## Step by step

1. **Two pages** (W102, W103). The first says that Scoot only does what Keeper's decision card says, so the place to begin is the action, and the way to go is backwards. The second is a page to try: the child opens the action tile, with "Show me".
2. **The symptoms.** The window shows the dark Common Room. Florence's sentence W104 says what is seen there and that the second round button shows another room.
3. **The child opens stages** in any order. For each, Florence reads the two panes: this went in, and this came out, naming the stage (W105 to W109 for the first case). She gives no verdict. The child stamps each tile as they judge it.
4. **The child repairs the stage they marked,** or presses "Change this part" on any open stage. The films of the table above play, each about six seconds. After a change that did not help, Florence says what is now seen (W130 for the sensor, W131 for the brain and for Scoot, W132 for Keeper) and lays that stage's two panes on the board again (W110), and Noor's bubble asks what the evidence was (W111). After the repair, Emeka's bubble (W112) says from under the floor what he found, and Florence's sentence W113 says in order what the child looked at.
5. **The trail.** A paper strip on the table shows the five small pictures of the Chain with the child's stamps and the order in which the stages were opened, as small figures 1 to 5. It is the record of the chase and it carries no mark.
6. **The second case.** A held sentence with Mei's bubble (W114, W115) brings Gerald in. The child chases again. Florence's sentences are W116 to W124, which include the moment when the first repair has not stopped Scoot (W121) and a sentence for each range of the line.
7. **The hand-over.** Supper is finished at last in the window, with Gerald on the table. Commander Noor looks at the dark window. A line of dust is crossing the moons (W125).

## The discoveries

- `chase.symptoms` (5): when the child has shown both rooms of the first case in the window. W126.
- `chase.two` (5): when the child has opened two different stages of one case. W127.
- `chase.sequence` (10): when the child stamps the faulty stage of either case with the triangle, having opened that stage and at least two others in that case, and having changed no healthy part in that case. W128.

## Where the words wait, and which press is the next one

The pages and W114 wait for "Next". The next press is the action tile on the page to try, and after that the next unopened tile to the left of the last one opened, so that the outline itself walks backwards; it never points at a stamp or at "Change this part". When one tile carries the triangle, "Repair the stage I marked" is the next press. Stamps, the room buttons and "Change this part" are yellow and still.

## What each choice changes

The Common Room is lit and the Storeroom dark in the base view from now on. Gerald's probe is seen in the soil and the line on Gerald's small card is where the child put it. The record keeps the order of the chase.

## How the child tries again

Every stage can be opened again as often as the child likes, and a stamp can be changed at any time. A part that was changed and made things worse is put back with one press, and nothing is lost. Both trail strips are kept, and a click on one shows its case again on the board. "Chase it again" on the last screen plays either case from its beginning.

## The record

Field `chase`: `{ case1: { opened: [ stages in order ], changed: [ stages ], found: true }, case2: { opened, changed, first: 'sensor' or 'brain', line } }`. Ready-made value: `{ case1: { opened: ['action', 'decision', 'brain', 'data'], changed: [], found: true }, case2: { opened: ['action', 'decision', 'brain', 'data', 'sensor', 'brain'], changed: [], first: 'sensor', line: 3 } }`.

## Sounds

The lamp's quiet hum and the missing high note of nobody moving. A soft glass note as each tile lights, a step lower for each stage further back, so that walking backwards is heard as a falling scale. The stamps: a wooden knock. Scoot's switch and its puzzled chirp. Emeka's voice from under the floor is a muffled murmur before his bubble opens. Water pouring, and Gerald's saucer.

## The counts expected

Presses that only move on: at most 5. "Next" presses: 3. Decisions: at least 7 (each stamp is one). Longest wait: 6 seconds. First action within 30 seconds.

## The sample path for `play.mjs`

Turn the pages; open the action; show the Storeroom; open the decision, the brain and the data, stamping each; stamp the data with the triangle; repair; second case: open from the action back to the sensor, stamp the sensor with the triangle, repair; see Scoot water again; open the brain; stamp it; repair; drag the line to 3; go on. A second path, `--careless`, presses "Change this part" on the brain and on the action in the first case, puts each back, and then repairs the data. A third, `--brain-first`, repairs the brain before the sensor in the second case.

## Names for `?at=`

`told-1`, `told-2`, `symptom-1`, `symptom-2`, `open-action`, `open-decision`, `open-brain`, `open-data`, `open-sensor`, `change-brain`, `change-action`, `repaired-1`, `trail`, `case-2`, `still-watering`, `brain-again`, `line`, `handover`.

## Finished when

- Every pane of both tables is drawn from `hab/chain-model.js`, and Florence's sentence for a stage is made from the same two things that the panes show.
- In every look inside, both panes and the figures in them can be read at both sizes, and the arrow between them points from what went in to what came out.
- The fault at the data stage can be seen in the panes without reading: the same pipe, with movement at one end and none at the other.
- The probe lying on the saucer's rim can be seen plainly in the sensor stage's left pane.
- The three marks (teal circle with a dot, red-orange triangle, small spanner) differ in shape, and no tile is ever yellow.
- The dim room is readable: every face, every tile's name and the table's edge can be made out in the darkest picture.
- A drag and a click-then-click both work for the stamps and for the line's handle.
- No sentence, bubble or film blames Scoot, Keeper, a brain or Idris.

## The three things most likely to go wrong

1. The two panes look alike for a healthy stage and the child sees nothing in them. Give every pane a picture that shows the thing itself (Scoot at the switch, the decision card, the brain's answer as a picture of an empty room), so that "it matches" is a thing the child sees.
2. The child stamps at random and repairs. The story button is drawn only when one triangle stands on the table, and Noor's question after a change that did not help is the only prompt; do not add more.
3. The board, the window and the people crowd the picture. Keep the board dark except for the two lit panes, and keep Noor and Idris in the lamp's light at the left where nothing opens over them.
