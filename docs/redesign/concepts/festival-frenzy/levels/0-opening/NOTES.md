# The opening, "A guide that knows nobody": builder's notes (16 December 2026)

## How to run it

Open `index.html` in this folder through a local server. Without `?at=` the level opens on the title screen the first time, and on the world map once the flight has been seen. `?at=` opens a step directly: title, map, flight, arrive-1, arrive-2, tip, jars, emblem, gate, visitors, same, result or end.

The play script plays the whole level, or the steps named after `--at`, writes each run to a new folder under `pictures/` and makes `sheet.jpg` there:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/0-opening/play.mjs <new folder name> --back
```

`--size 1366x768` changes the screen size, `--quick` leaves out the 30-second wait on the first instruction page, and `--back` also plays a second visit (map, flight with "Skip the flight", landing with "Skip the instructions").

`route-check.mjs` checks the balloon's path with the world's shared checks. It passes: the path is 396 units long, no heading jumps more than 30 degrees in one step, the camera stays within 30 degrees of the balloon's heading all the way, and the balloon only moves forwards.

## What the level does

1. The title screen shows "Festival Frenzy" and one "Start" button. Nothing of the festival is built behind it.
2. The world map of chapter 1 shows every town as finished, with the chapter's words and the told line "Chapter 2: Bring the City to Life". The Festival Frenzy sign pops up as the only pressable thing.
3. Clicking the sign sends a coral and teal balloon from Power City's Grid Hall. It dives, then flies for about twenty seconds past Florence's house (Florence waves from her garden) and over the towns, while the light goes from night through dawn to afternoon. Florence's two sentences are in the band all the way. On a second visit "Skip the flight" is offered.
4. The picture fades to white and settles from above onto the festival gate at 14:30. The balloon's shadow passes, its rope drops with a thump, and Marlo walks in. The level's title shows, and the discovery glass appears.
5. Two instruction pages with "Next" and "Back": the first rings Tip, the second rings Marlo and then Tip. On a second visit "Skip the instructions" is offered.
6. "Click Tip to say hello." Tip spins, its five jars ring one after another with a small sound, and the sentence about the five empty jars follows.
7. The emblem choice: four flags (Kite, Wave, Leaf, Drum) stand on a wooden bar at the right. Clicking a flag or its name tries it on the nearest flag. "Fly this emblem" then sends it across every flag in a wave, onto Tip's disc, and onto Marlo's clipboard as a stamp. The choice is kept in the record field `emblem`.
8. The camera turns to the gate, where four visitors (Ines, Tariq, Wren and Bo) wait behind a red rope. "Click the rope to let them in."
9. "Click each visitor to ask Tip for an idea." Each visitor walks to the yellow plate beside Tip; Tip's jars ring, it creaks and points, and "Tip suggests: the Main Stage" is told above the picture. Each visitor gets a wristband and walks on.
10. "Tip gave all three the same idea. It has nothing else to go on."
11. A round picture of the Main Stage opens at the top right. It shows the three visitors' faces (a grin, a flat face and a smile) above "Ines: 3 smiles. Tariq: 1 smile. Wren: 2 smiles." Then the result sentence follows.
12. The drummer climbs onto the stage, the turntable turns, Tip rolls, and the last sentence "Tip learns by watching what people do. It can start with you." is shown with "Play again". Tip can be clicked to show the round picture again.

## Counts from the last whole play (1280 by 720, `pictures/play-1/`)

Moving on 3, decisions 1, instruction pages 7, actions 6, longest wait 5.2 seconds, first action 0 seconds after its sentence, journey 23 seconds.

## Sizes

At 1280 by 720, Marlo is about 540 pixels tall at the arrival and 419 at the gate, Tip about 513 and 551, and the visitors 240 to 400. In the round picture the faces are 124 to 149 pixels high. At 1366 by 768 every key screen was taken (`pictures/at-1366/`), and the instruction ring was repaired and checked again (`pictures/round-3b-1366/`).

## The four questions

- **Is it long enough?** Yes, for an opening. It runs about four to five minutes for a child who reads every page, which suits a short first scene that sets up the hour. It is not meant to be a full level.
- **Does it need more activities or scenes?** No new ones. Every step the brief asks for is there. The flight could hold more to look at (more of the towns passing close by), but that is the director's choice.
- **Am I proud of it?** Partly. The landing, Tip's jars, the flag wave and the round picture of the stage work and read clearly. I am not proud of the gate: the four visitors stand close together and the turning outline round the rope crosses Wren's face, and the visitor walking to the plate passes in front of Marlo.
- **Am I impressed by the experience?** Not yet fully. The world map and the flight carry the journey well, but the first two seconds of the flight are dark and seen almost from straight above, so the start of the flight does not show much.

## What is still wrong

- The whole play has not been run again after the last repairs (Marlo's and Crumbs's places at the gate, the queue, and the instruction ring). The Mac's safety check refused that run; the command is in HANDOVER.md.
- At the gate the visitors stand close together, and the turning outline round the rope lies across Wren's face.
- In the visitor step the turning outline round the visitor also covers Marlo, who stands behind, with its faint fill.
- The first seconds of the flight are dark and seen from nearly straight above.
- The words on the world map's sign read "7 Festival Frenzy Next", as the shared world file draws them.
- The play script prints an older wording of one of its own lines; the change was refused (HANDOVER.md).
