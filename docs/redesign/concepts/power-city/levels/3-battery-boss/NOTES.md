# Battery Boss (Power City, level 3): builder's notes

## What it is

The child stands in the Jar Hall at 15:00. Ten jars are the city's battery. Above them run eight lit panels for the parts of the day, each with a card (how much sun and wind fill, how much the city empties), a hook, and a tube that shows how full the jars would be at the end of that part. The child hangs three plates (trams, glasshouses, water tower) on hooks, then presses "Run the day". The day runs in 11.2 seconds; the evening is colder than the Forecaster's best guess but inside its "not sure" band. Florence reports two rows (light wasted, Old Engine used) with a tick, dash or cross after the evidence. The child can change the plan as often as they like (earlier tries stay as small pictures) or keep it. All words are labelled placeholders taken from the brief.

Files: `index.html` (styles and page), `level.js` (scene, overlay, steps, toys, `window.pc`), `sums.js` (the pure rule), `check-sums.mjs` (an independent second working of the rule), `play.mjs` (plays with real mouse moves), `QUESTIONS.md` (choices the direction did not make).

## The record and messages

- Record `powercity.v1` in localStorage gains `battery: {jobs, wasted, engine, end, tries}` and `done` gains 3. Each try keeps its jobs, results, and the guessed and real tube levels.
- Keeping the plan posts `{powerCity:'end', part:'3-battery-boss', level:3}`; inside the game the last button posts `{powerCity:'next', part:'3-battery-boss', level:3}`, and alone it says "Back to the city map" and reloads.
- `window.pc` gives ready, log, counts, step, hooks(), guess(), real(), jars, record(), tries() and where(name, k), like levels 0 and 1.

## How to run the checks

From this folder, on the Mac:
`NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs` and the same with `--careless`, `--sizes`, `--toys`, `--drag`, `--test`. Each saves pictures and a contact sheet in `pictures/<mode>/`. `node check-sums.mjs` checks the sums. The port is 8834.

## What was checked (7 Dec 2026)

- **Sums.** All 336 ways of hanging the plates agree between `sums.js` and the second working, on both the guessed and the real day. The brief's three sample plans give the results the brief states. 14 ways are good on both checks on the real day, and 74 more are good only on the guessed day, so the hint has room to teach.
- **Sample path** (`pictures/play/sheet.jpg`, 21 pictures): no page errors; the kept plan (trams 9:00, glasshouses 12:00, water 21:00) wastes nothing and needs no Old Engine; the record is correct.
- **Four counts** (sample path): 2 presses that only move the story on; 6 real decisions; longest wait 11.8 seconds (limit 12; it was 12.9 before the backward glide was removed); first action at 7.4 seconds (2.1 seconds on the careless path).
- **Careless path** (`pictures/careless/`): a hook clicked with no plate, a plate clicked twice, a plate dropped on the jars, on a full hook, and dragged quickly to the edges, clicks during the run, "Change" and "Keep" pressed twice, and keeping a poor plan. All behave: plates go back or snap within 60 pixels, nothing happens during the run, nothing is pressed twice, and a poor plan is kept without any fail. No page errors.
- **Sizes** (`pictures/sizes/`): 1280 by 720, 1280 by 680 and 1024 by 768 at every step. Nothing spills, no text under 14 pixels, no word is cut, cards and names do not cover tubes. Hooks are 58 pixels (56 at 1024), tubes 26 by 120 (the brief's minimum is 56, and 18 by 110).
- **Toys** (`pictures/toys/`): 20 things in the picture were pointed at and clicked, including Amara, the Forecaster, both keepers, full and empty jars, panels, cards, tubes, sparks and puffs, the legend, walls, floor, the city through the glass and the light shafts. Every one makes a small movement and at least one sound; none is yellow.
- **Drag** (`pictures/drag/`): 794 frames while dragging, median 16.7 milliseconds; one frame of 150 milliseconds, probably the first draw of a new material.
- **The three risks in the brief.** Crowding at 1024 by 768: see `pictures/sizes/07` to `12`. Jars as black shapes against the window: the light shafts and the glow keep them lit (`pictures/play/14`). The sums: as above.

I cannot hear sound in this setting, so the sounds are checked only by counting that they are called. Smooth movement can only be judged from frame times, not seen.

## Proud test

Round 1 (after the first build): Florence's words spilled out of the band, the longest wait was 12.9 seconds, the Forecaster was a white glare at the edge, Amara was only a head, the keepers did not move, plates could not answer as toys, and the tube reading said "At the end of the middle of the day". All of these were repaired and checked again in the pictures above.

1. **Is it long enough?** Not quite. A careful child who reads, points at the tubes and sparks, places three plates, runs the day, reads the result, changes the plan once and runs again takes about five minutes, not the eight the direction aims for. The brief has one board and one run; more length would need a second day or a new activity, which is the director's decision.
2. **Does it need more activities or scenes?** Possibly one: a short second day (for example a day with no wind) would give the child a reason to plan again. I have not added it, because it is a design decision.
3. **Am I proud of it?** Yes, of the board and the run. The hall is warm and lit, the jars fill and drain where the child can see them, the evening card sways and says "not sure", and the change between the two runs shows the lesson.
4. **Am I impressed by the experience?** Mostly. The weak parts are below.

## Directed changes (7 Dec 2026, after the first build was accepted)

While the day runs, Florence now says what is happening to the jars in each stretch, worked out from the real sums (filling, emptying, light wasted, or the cold evening using more than the best guess so the Old Engine has to make a stated number of jars), with the job that is running named first; after a missed drop or a hook clicked with no plate she says plainly what happened and that the child can try again or try another plan, and her usual words come back on the next good move. The sample path was run again with no page errors (`pictures/play/sheet.jpg` renewed). The careless path was run on the new sentences before the last small repair and was not run again after it.

## What is still weak

- People are always cut off at the bottom of the picture, because the jars must sit under the row of panels. Amara and the Forecaster are seen from the chest up.
- The Old Engine is outside the picture; the child sees its work only as puffs on the tubes, the engine flow and its sound.
- The row of eight columns is busy; it fits at every size tested, but a child may need Florence's reading of the tubes to understand them.
- The careful play is about five minutes, short of the aim.
