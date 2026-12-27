# Level 2: Data Pipes

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W45 to W70 are in `../../WORDS-NEEDED.md`. About 8 minutes. Port 9442.

## What this level is for

Part 2: "Connect sensor signals to the correct control systems." The child turns junctions in a network of glass pipes so that each sensor's data reaches the right inlet of Keeper, and sees what a perfectly good brain does when it is handed the right data for the wrong job. The kind of play is a turning puzzle with a test the child starts.

There are two rounds. The first has three signals and one fault. The second adds a signal that must arrive first, a coil that makes data late, a pipe that two signals may share, and a copier.

## Place, camera, time and light

Sol 2, 10:30, in the Crawl Way under the floor. It is a long low space, dark blue and readable, lit by the pipes themselves and by five shafts of pale light that fall through the floor grilles above. The camera is side-on to the back wall of the Crawl Way, where the pipes are fixed, and does not move in this level.

Along the top of the picture runs the underside of the floor, 60 pixels deep, with the grilles in it. Through the grilles the child sees the soles of Idris's boots walking, Scoot's three wheels and the legs of a chair. They move now and then and are toys.

At 10:25, before the level begins, Emeka turned the Bunk Room's hand switch off again, so that Keeper alone works that room's heater. The heater is therefore off when the level opens, and it stays off until the heat data reaches the heat inlet.

## Who is there

Emeka half sits on a low wheeled board at the bottom left with a torch: his legs lie along the board, his back is raised about 50 degrees on one elbow, and his head is upright and turned three-quarters towards the pipes, so that both eyes and his mouth are seen. He is 170 pixels from boot to cap, stands wholly inside the picture between 24 and 250 across, and looks at whatever the child turns. Scoot's lamp on its stalk hangs down through an open grille at the top left and follows the pointer.

## The pipes, and how they look

Each pipe is clear glass 26 pixels wide on a dark wall. Data travels as lit shapes, each 18 pixels, one every second: an orange triangle for heat, a blue drop for water, a green ring for air and, in round 2, a red-orange bell for the door alarm. A turning junction is a brass collar 64 pixels across with a yellow ring round it and a white arrow showing which way it sends things. A click turns it to its next position in a quarter of a second, with a click and a seat. A bridge, where one pipe passes over another, is drawn with the upper pipe arched, and nothing can turn there. An open pipe end drips light onto the floor.

## The arrangement of the screen at 1280 by 720

The pipe wall fills the picture from 40 to 880 across and from 80 to 530 down. Sources come down from the floor at the top. Inlets are brass funnels at the right edge of the wall, each with a white picture of its machine and its shape, 56 pixels: the air maker with a ring, the heater with a triangle, the pump with a drop.

**Round 1 positions.**

| Thing | Across, down | Where it sends |
|---|---|---|
| Heat source | 140, 80 | Down to J1 |
| Water source | 380, 80 | Down, over the bridge at 380, 220, to J2 |
| Air source | 620, 80 | Down to J4 |
| J1 | 140, 220 | A: right along 220, over the bridge at 380, to J3. B: down to an open end at 140, 400. |
| J2 | 380, 330 | A: down to 430 and right to the water inlet. (B is used in round 2.) |
| J3 | 500, 220 | A: down to 430, where it joins the water inlet's pipe. B: right, over the bridge at 620, to 740, down to 300 and right to the heat inlet. |
| J4 | 620, 170 | A: right to the air inlet. B: down, under the bridge at 620, 220, to 300, where it joins the heat inlet's pipe. |
| Air inlet | 880, 170 | |
| Heat inlet | 880, 300 | |
| Water inlet | 880, 430 | |

As found: J1 at B, J2 at A, J3 at A, J4 at A. The answer is J1 at A and J3 at B.

**Round 2 adds:**

| Thing | Across, down | Where it sends |
|---|---|---|
| Alarm source | 260, 80 | Down, over the bridge at 260, 220, to J5 |
| J5 | 260, 500 | A: straight into the express pipe. B: round the coil (five turns of pipe drawn at 180, 470) and then into the express pipe. |
| The express pipe | Along 500, from 260 to 800 | A wider pipe, 34 pixels, to the sorting box |
| The sorting box | 800, 500 | Fixed. It sends bells right to the alarm inlet at 880, 500 and drops up the pipe to the water inlet. |
| J2, position B | | Left to 320, down to 500 and into the express pipe |
| J6, a copier | 740, 220 | The heat goes on to the heat inlet as before. Its copy goes: A, up to the Bunk Room's wall display at 740, 80; B, up and right into the air inlet's pipe at 800, 170; C, right along 220 to a riser at 860, 220 marked with the Control Room's board. |

As found in round 2: J1 at A, J3 at B, J4 at A (the child's answer stands), J2 at B, J5 at B, J6 at B.

**The porthole** is a round brass periscope window, 300 pixels across, centred at 1080 across and 230 down. It shows the room upstairs that matters for the last send, as a small live view. It is part of the scene, has no yellow and cannot be pressed. Under it, at 1080 across and 430 down, a small digital counter shows seconds in round 2 while the alarm is being tested.

"Send the data" is the story button at the right end of Florence's band. In round 2, "Test the door alarm" stands to its left. The top left 220 by 80 pixels is kept clear; the heat source at 140 is below it.

## The results that must come out (`hab/pipes-model.js`)

The model holds the network as a list of junctions and their exits, and works out for any setting where each signal arrives and how long the alarm takes. `model-check.mjs` runs all 8 settings of J1, J3 and J4 in round 1 and all 24 settings of J2, J5 and J6 in round 2.

| What arrives where | What the porthole shows upstairs |
|---|---|
| Heat reaches no inlet | Keeper's window shows a dash for the Bunk Room. The heater is off. Idris pulls his blanket back round him. |
| Heat (14) reaches the water inlet | The water brain is told 14 on a tank that holds 10, decides the tank is too full, and Scoot opens the drain. The glass tube falls from 6 to 4 before Emeka's hand closes the valve. |
| Air (8) reaches the heat inlet | The heat brain is told 8 degrees and turns the Common Room's heater to full. Mei fans herself and takes her cardigan off. |
| A copy of the heat reaches the air inlet | The air brain is told 14 and 8 in turn. The air maker races and slows, the ribbons flap and drop, and Gerald sways. |
| Every signal reaches its own inlet and no other | The heater comes on in the Bunk Room by itself, the tube is steady, the ribbons flutter evenly. The full chord sounds. |

| Round 2: the alarm's route | Seconds until Keeper's lamp turns |
|---|---|
| J5 at A, alone in the express pipe | 2 |
| J5 at A, sharing the express pipe with water | 5 |
| J5 at B, alone | 8 |
| J5 at B, sharing | 11 |

In the alarm test Idris opens the Airlock's inner locker door, which is the door the alarm watches, and stands waiting. Two seconds earns a tick, five a dash, and eight or eleven a cross. With J6 at A the Bunk Room's wall lights up with the room's heat in figures. With J6 at C the Control Room's board does. Both are good.

## Step by step

1. **Three pages** (W45 to W47). The first says where the child is and that the lit shapes are the sensors' data on its way to Keeper. The second names the three shapes. The third is a page to try: the child presses "Send the data" as the pipes were found, with "Show me". The triangles run to the open end and drip onto the floor, and the porthole shows the dash and Idris in his blanket. Florence's sentence W48 says where the heat data ended and what Keeper was told.
2. **Follow a signal.** A click on a source sends one slow, bright shape along that signal's present path, and the path stays lit behind it. Florence says where it ended (W49 to W52, one form for an inlet, one for an open end, one for the wrong inlet, one for a display).
3. **The child turns junctions and sends,** as often as they like. Each send is a film of at most eight seconds, with "Pause". After each send the porthole plays its consequence for about five seconds, and Florence says what arrived where and what Keeper's brain did with it (W53 to W56). She does not say which junction to turn.
4. **Round 1 is done** when every signal reaches its own inlet. The Bunk Room's heater comes on by itself for the first time (W57).
5. **Round 2.** A held sentence with Emeka's bubble (W58, W59) says that he has added the door alarm, which must reach Keeper before anything else, and a copier so that people can read the heat on a wall. One page (W60) shows the coil, the express pipe and the copier.
6. **The child turns, sends and tests the alarm.** The counter under the porthole counts the seconds in figures while Idris waits. Florence's sentences are W61 to W64.
7. **The result strip** lies on Emeka's board as paper: one small picture of the pipe wall for each send, with the porthole's last picture and the alarm's seconds, then three sentences (W70: each signal in its own place; the alarm first; the heat on a wall), each followed by a tick, a dash or a cross. A click on an earlier try shows it again. "Try another way" and "Keep these pipes" are in the band.
8. **The hand-over.** Florence's sentence W65 says that every sensor's data now reaches the right inlet. In the porthole, Keeper's rack is seen with its three cards, and the Bunk Room's heater is clicking on and off every few seconds. Florence says only what is seen (W66).

## The discoveries

- `pipes.trace` (5): the first time a tracer started by the child reaches the end of its path. W67.
- `pipes.fail` (5): the first time a send ends with a signal at the wrong inlet or at no inlet and the porthole's film has played. W68.
- `pipes.verify` (10): the first send in which every signal reaches its own inlet and no other, after an earlier send in this visit that did not. W69.

## Where the words wait, and which press is the next one

The pages and W58 wait for "Next". The next press is "Send the data" on the page to try; then the heat source, until the child has followed one signal; then nothing, because which junction to turn is the child's own; "Send the data" whenever a junction has been turned since the last send; "Test the door alarm" in round 2 after a send in which the bells reached the alarm inlet; "Keep these pipes" once all three sentences have a tick.

## What each choice changes

The base view's Crawl Way strip shows the child's routes as three steady lines. The heat is shown on the wall of the room the child chose, in every later picture of that room.

## How the child tries again

Junctions can be turned and data sent without limit. Every send stays on the strip. A repeated send plays at twice its speed. A small still yellow button, "Put the pipes back as Emeka left them", stands at the left of the band's tray.

## The record

Field `pipes`: `{ sends1, failed: [ kinds seen ], round1: true, j2, j5, j6, alarm, sends2 }`. Ready-made value: `{ sends1: 3, failed: ['open', 'water'], round1: true, j2: 'A', j5: 'A', j6: 'A', alarm: 2, sends2: 3 }`.

## Sounds

Glassy ticks pitched by system as shapes travel; the click and seat of a junction; drips at an open end; the drain's gurgle; the heater's tick; the door alarm's two gentle notes; boots on the grille above.

## The counts expected

Presses that only move on: at most 4. "Next" presses: 5. Decisions: at least 6 (each junction turned is one). Longest wait: 8 seconds. First action within 30 seconds.

## The sample path for `play.mjs`

Turn the pages and send as found; follow the heat; turn J1 and send (the drain opens); turn J3 and send (round 1 done); round 2: send as found; turn J6 to A; turn J2 to A; test the alarm (8 seconds); turn J5 to A; send and test (2 seconds); keep. A second path, `--careless`, turns J4 in round 1 and keeps J6 at B for one send. A third, `--board`, chooses J6 at C.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `as-found`, `trace`, `heat-in-water`, `air-in-heat`, `round1-done`, `round2`, `copy-in-air`, `alarm-8`, `alarm-5`, `alarm-2`, `strip`, `handover`.

## Finished when

- `model-check.mjs` shows that every setting gives the arrivals and seconds above, that round 1 has exactly one setting that is right, and that round 2 has exactly two (J6 at A and at C).
- Every junction's arrow shows truly where it sends things, in every position.
- A shape never leaves its pipe, never passes through another shape at a bridge, and never overtakes in a shared pipe.
- Each signal can be told from the others with the colours taken away.
- The porthole's five consequences differ at a glance and each is readable at 300 pixels.
- Nothing in the picture is yellow except the rings of the junctions and the sources: not the brass, not the torch, not the shafts of light.
- The strip, the counter and Emeka cover no junction, source or inlet at either size.

## The three things most likely to go wrong

1. The network reads as a tangle. Keep the wall dark and plain, give each pipe a gap of at least 60 pixels from its neighbour, and dim every pipe that carries nothing.
2. The child cannot connect the porthole with the pipes. When a film begins, send one large copy of the arriving shape from the inlet up into the porthole's frame.
3. The brass collars look like yellow buttons that are not ringed, or the yellow rings are lost on brass. Make the brass a dull brown-gold, clearly darker and redder than the button yellow.
