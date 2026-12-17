# Cake Smuggler: notes from its builder

## What is here

- `index.html` opens the level. `core.js` builds the one scene (the shared house at 10:30, the people, the hat, Sensor Vision, the layer of things drawn over the picture, the cake drawing and the clock). `level.js` runs part one (choosing a way), part three (the arrival, the evidence, the clue cards, trying again and keeping) and `?at=`. `routes.js` holds the three ways. `props.js` holds the level's own models: the cake box, the kitchen tiles and Blink's cone, the garden's sprinklers, stones and greenhouse doors, and the flattened tube network with its pod. `level.css` is the level's own look.
- `play.mjs` plays the level with the mouse and takes pictures. Each run writes to a new folder under `pictures/` and makes `sheet.jpg` there. Port 8909.
- The record field is `cake` in `opsurprise.v1`, as the brief gives it. Address words: `?at=`, `?next=`, `?speed=`, `?record=ready|none`, `?disc=none|75|all`. When the level runs inside the joined game it posts `{ operationSurprise: 'end' | 'next', part: '1-cake-smuggler' }` to the parent. `window.surprise` gives the step, the record, the counts, the clues, the flowers and the choices.
- The builder also filled the shared file `house/discovery-words.js`, which the house builder had left empty, with the writer's exact sentences D1 to D15, D1c to D15c and W9 from `WORDS-WRITTEN.md`.

## What was checked, and what was not

One round of pictures was taken at 1280 by 720 (`pictures/run-20261215-005132-at/sheet.jpg`): part one, the kitchen with Beep's chips, the garden lawn, the tubes running, and the result. All five loaded with no page errors. They showed real faults, and the builder repaired them in code: the signposts covered each other and Juno, the garden camera stood too close to the house wall with Juno's head turned to the camera, the tubes were far too fat and filled the picture, and the result's clue cards were too big and covered the cake.

The second round of pictures, which would have shown those repairs, was refused by the Mac's safety check (`../../HANDOVER.md`, under "Cake Smuggler"). After that the builder could change code only. So none of the following has been seen working: the repairs above, the instruction pages, the sample path from start to end, the tubes run with Pause, keeping a cake, Juno's list, the second run with "Skip the instructions", and every picture at 1366 by 768. The four counts have not been measured. The designed values are: presses that only move on 2, "Next" presses on a first play of the sample path 5, at least 8 decisions, a longest wait of about 12 seconds on the tubes' slow track (the brief asks for 10), and a first action possible at once.

## What is still wrong or weak

- Nothing after the first round of pictures has been looked at, so there may be overlaps, cut-off words or broken steps that the builder has not seen.
- People are much smaller than the brief asks in part one, the kitchen and the tubes (`../../QUESTIONS.md`, Cake Smuggler, item 2).
- The garden's geography is squeezed, and its sprinklers, stones and doors are simple models that have been seen only once, before they were made smaller.
- The tube network was rebuilt after the first picture and has not been seen since. Its loops may still crowd each other.
- The result's evidence row has not been seen at its new size; the drawing of the cake, the choices and the two sentences may still be too wide for 1280 pixels.
- In the tubes, the turning outline never sits on the gate chips (item 10 in the questions).
- The backs of most clue cards, the sentence for choosing which run to keep and the lines of Juno's list still need words (`../../game/NEW-WORDS.md`).
- Sounds use the house's sounds by name; they have not been heard.

## The four questions

1. **Is it long enough?** Probably yes, by design: part one, one full way with its instruction pages and the result take about four or five minutes, and a second way and keeping add three or four more. This has not been timed, because the sample path has not been run.
2. **Does it need more activities or scenes?** Not more; it needs the ones it has to be seen and polished. Each way plays differently (clicking in time, holding to walk, setting levers ahead of a pod), which is what the brief asks for.
3. **Am I proud of it?** No, not yet. The structure is complete and follows the brief closely, but I have seen only five pictures of it, all before the first repairs, and a level I have not watched being played from start to end is not one I can be proud of.
4. **Am I impressed by the experience?** No, not yet, for the same reason. The kitchen picture looked warm and readable; the garden and tubes pictures were not good enough before the repairs, and I have not seen them since.

## Handover pass, 15 December 2026

A helper ran the handed-over commands and made repairs, three rounds at most. These are what was played and what was changed.

- **The sample path (`node play.mjs`) does not yet pass.** It was played four times. The first run stopped in the kitchen, because tiles 5 and 6 lay under the Sensor Vision words and off the picture; the tiles were moved (`routes.js`, `TILES`), and the kitchen now passes to the pantry. The later runs stopped in the garden. Two were faults of the play script (the mouse was held down over Florence's band, not over the picture) and were repaired. The last run (`pictures/run-20261215-205227-garden/sheet.jpg`) crossed the lawn and stopped at the pond, because the level stops Juno at each cut of the camera and the script went on holding the mouse. The script now lets go at a change of scene, but that repair has not been played, because the three rounds were used.
- **The tubes way (`node play.mjs --route tubes`) passes** with no page errors (`pictures/run-20261215-205921-tubes/sheet.jpg`). Counts: presses that only move on 1, "Next" presses 5, decisions 7, first action at 2.7 seconds. A lever pressed while paused did not move. The discoveries `cake.eyes` and `cake.ways` were found, and "Skip the instructions" showed and worked.
- **The key screens at 1366 by 768 (`node play.mjs --at all`)** gave one page error, at `?at=told-2` ("Cannot read properties of undefined (reading 'openCard')"); `window.surprise.partOne` is now set before the pages start. That repair has not been seen in a picture. Sheet: `pictures/run-20261215-210200-at/sheet.jpg`.
- **Florence's box was empty** at several steps, because a held sentence cleared the band on the next press. The held sentence now falls back to the way's standing sentence (`core.js`, `setFloor`), each way sets that sentence from the brief's existing words, and part one says the existing signpost sentence when there are no pages. Not yet seen in a picture.
- **The evidence row covered the Sensor Vision words** on the result; those words are hidden while the result shows (`level.css`, `.cs-resulting`).
- The first handed-over test pictures (`--at told-1,garden-lawn,tubes,result --size 1280x720`) were not run separately, because the whole plays cover the same screens.

Still wrong:

- The garden sample path has not passed (see above).
- The garden cameras at the pond and the greenhouse stand inside the greenhouse, and the kitchen camera cannot see the pantry door. These are camera choices for the director.
- The result's clue cards use 12 and 13 pixel words, below the 14 pixel smallest size. The command that would have raised them to 14 pixels was refused by the Mac's safety check and was not tried another way.
- People are still far smaller than the brief asks. On the patio, the arm labels lie over Juno. A discovery slip briefly covers the hat's words in the kitchen. Juno's list has no words yet. The tubes picture does not show the people or the pod clearly.
- The play script does not yet check that Florence's sentence and the counter agree.

## Repair pass, 15 December 2026 (later)

- **The sample path now passes from start to end, the garden way included.** The script's earlier change (letting go of the mouse at each change of scene) was enough; nothing else had to be repaired. The run walked the lawn, the pond and the greenhouse, kept the garden cake, showed Juno's list and checked "Skip the instructions" on a second run, with no page errors. Counts: presses that only move on 1, "Next" presses 5, decisions 7, first action at 2.1 seconds. Discoveries found: `cake.eyes`, `cake.ways`, `cake.careful`. Sheet: `pictures/run-20261215-220942-garden/sheet.jpg`. One thing to know: the script's comment says one stepping stone is taken out of time on purpose (one splash), but this run had no splash (`splashes: 0` in the record); the script does not check for the splash, so this is not a failure, but the splash itself was not seen.
- **`--at all` at 1366 by 768 now has no page errors;** the `?at=told-2` error ("reading 'openCard'") is gone. Sheet: `pictures/run-20261215-221158-at/sheet.jpg`.
- **The result's clue card words are now 14 pixels** (`level.css`: the card, its words and its heading, and the smaller-screen rule). Pictured at 1280 by 720 (`pictures/run-20261215-221413-at/`, result and card) and at 1366 by 768 (`pictures/run-20261215-221438-at/`): all five cards' words fit inside their cards, and nothing is cut off, so the cards did not need to be larger.
