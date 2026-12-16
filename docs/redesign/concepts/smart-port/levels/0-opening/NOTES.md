# The opening of Smart Port: the builder's notes

## What the level does

The child sees the title "Smart Port" with one "Start" button. After Start the world map arrives, with games 1 to 9 shown as finished, and only the sign of Smart Port has the turning outline. A press on the sign starts the journey: the camera dives to the water bus at Florence's jetty in about 3 seconds, and the water bus runs down the river, out to sea, east along the coast and into the harbour in 12 seconds, while Florence says her ride sentence. The camera settles at the west end of the quay in one move.

Three instruction pages follow in Florence's band. Page 1 points at Atlas's one lamp while Marla greets the child in a bubble; page 2 points at the four places, the harbour mouth, crane B, the yard and the gate, while a faint lamp shows the work moving with the beam; page 3 lets the child click a place to point the lamp there, with "Show me" beside it.

In the lamp toy the clock starts at the first click and runs from 06:00 to 06:45, one minute a second. The child points Atlas's one lamp at a place, and only that place works: Sea Otter is guided in, crane B lifts a box, the carrier takes a box to the gate, or a lorry is loaded. Lorries queue at the gate and Puffin waits outside from 06:20. White words under each ring count the boxes and lorries. "Pause" stops the clock and the port. At 06:45 the beam goes out, the white words by the gate give the child's own count, and Florence says the same count. "Try once more" runs the toy again and keeps the first result in small above the new one; "Meet the team" is the next press.

The shed's door rolls up and four new agents come out. The child chooses a house flag from four (and may change it), which is hoisted on the cranes and agents; then Finn points at box 07 and the child chooses what is inside it (kites, bicycles or drums). The record keeps the flag, the contents, the first and last counts and the number of tries. The level ends with Florence's sentence and "Give out the jobs". On a later play the level starts on the world map, and "Skip the ride" and "Skip the instructions" are offered.

## How to run it

The whole play at 1280 by 720:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/0-opening/play.mjs --out=run3
```

Single steps take `--at=` with the names of the brief, and `--size=1366x768` for the other laptop size. Each run needs a new `--out` folder. `debug.mjs` and `debug2.mjs` are the builder's short looks inside the toy and take no part in the play.

## What the last whole play showed (run2)

The last whole play that ran is `pictures/run2/sheet.jpg`. The route passed its Node checks (264 units in 12 seconds, both lists empty, at most 32.3 degrees a second). Florence's count and the white words agreed in both results (0 of 12 on the sample path, then 4 of 12 with the best order). Pause stopped the clock. Only one thing had the turning outline in every picture. The record held the flag and the contents as chosen, and the second play offered both skips. There were no page errors. The two problems reported were Marla's and Finn's sizes (see QUESTIONS.md item 86).

After run2 these faults were repaired in code but have not been seen in a picture, because the Mac's safety check refused the builder's next command (see HANDOVER.md, "The opening"):

- The boxes on both ships had no position, because the deck height was read from a table that does not have it. So the ships looked empty, the crane's hoist had no position, and after a toy Finn turned towards box 07's missing position and vanished, with his bubble in the top left corner. The deck heights are now in the level, and Finn turns only towards a real position.
- The rings moved away from the pointer when the shared pressable effect lifted them, so a click could miss. They are now placed with left and top instead of a transform.
- The result words could run under the round map button; they now keep clear of it.
- A tree on the river bank filled the picture during the ride; the ride camera is now higher.

## The four questions

**Is it long enough?** Yes, I think so. On the sample path the level takes about four minutes for a first play: the arrival and the ride about 20 seconds, the pages about a minute, a toy of 45 seconds and a second try, then the team, the flag and the box.

**Does it need more activities or scenes?** No. It already holds the journey, the toy with a second try, and two decisions of the child's own; more would delay the first real level.

**Am I proud of it?** Not yet. The toy plays and its counts are right, but the last pictures I could see had empty ships, a tree filling the ride, and Finn missing from the team, and the repairs for these have not been seen in a picture. Marla and Finn are also smaller than the brief asks.

**Am I impressed by the experience?** Not yet, for the same reasons. The sunrise over the quay, the lamp's beam and the lorries queuing at the gate work well, but I would want to see run3 before saying yes.

## What is still wrong

- The repairs listed above have not been seen in a picture, and the four scripts have not been checked with `node --check` since the last edits (HANDOVER.md lists the commands waiting).
- Marla (about 215 pixels) and Finn (about 152 pixels) are smaller than the brief's 300 and 220 (QUESTIONS.md item 86).
- The dive turns the camera by more than 40 degrees in its last second (item 90).
- There is no hum for the water bus and no sound for the beam's sweep, a lorry pulling away or the carrier (item 99).
- The key screens at 1366 by 768 have not been taken.
