# Orbit Rescue: rules for the builders

Orbit Rescue is game 24 of the AI Lab, for children aged 8 to 12. One director made every design decision: the story, the place, the look, the cameras, the rules, the numbers, the effects and the sounds. Builders build exactly what is written. Where this plan is silent, a builder stops and asks, and does not decide.

The owner said of this game and its five sisters that they "need to have a higher level and quality of visual, interactive, special effects, experiential design than the last six games", and added "and sound effects and music". The last six games are the Mars chapter. Matching them is not enough. So the first two things built are not a level at all.

## 1. First: one sample scene and the signature interaction, judged before anything else

Nothing else is started until both of these have been judged, by someone other than the builder, against the Mars games' pictures (`docs/redesign/concepts/<game>/game/pictures/`, for example Space Station's) and found to be plainly beyond them.

### 1a. The sample scene: the door at dusk

Build enough of `lookout/` to show one picture at the full new level, at 1280 by 720 and at 1366 by 768, with Florence's band in place and empty of words: the control room seen from just inside the door at dusk (`levels/0-opening/BRIEF.md`, the door view). It must show, in one picture:

- the Orbit Table glowing in the middle distance, with the globe lit from within, turning, its light on the ceiling and on three faces from below;
- Priya, Mateo and Ingrid, each at least 170 pixels tall, with faces that can be read, lit warm on one side and cool on the other;
- three cones of lamp light with dust drifting in them, and soft shadows;
- the great window with the plum and rose dusk, the dish turning outside and the table reflected faintly in the glass;
- depth: something near and soft at the picture's edge, the people sharp, the window soft;
- materials that can be told apart: glass, dark timber, wool, copper, brushed steel.

Deliver also two pictures a second apart, to show that the scene is alive before anything is pressed (the globe, the dust, the dish and Sweep's line of light have all moved), and a recording or a written list of what is heard: the ridge wind, the dish's motor, the table's hum and Sweep's purr.

### 1b. The signature interaction: the time rail and the band

Build, on a page of its own in `lookout/signature/`, the part of level 2 from `scrub` to `pass` for approach 1 (`levels/2-close-approach-predictor/BRIEF.md`), with the real model, the real table and Mateo:

- the knob with its weight and its coasting, and everything that answers it while the mouse moves: the models and their tails, the globe's day and night, the band breathing, the two figures of the gap on the rim glass, the table's hum;
- the band itself, as a ribbon of rose light with grain flowing along it, widening ahead;
- the band's two handles and the two ghosts in the looking glass;
- the telescope's eye taking hold on the bright stretch and sliding off elsewhere;
- the pinch, with the beam from the dome, the ripple, the settling and the pale ghost of the old band;
- the dive through the glass to the pass, with the gap ruler;
- every sound of those things from the table in `DIRECTION.md`, section 10.

Deliver a play with the real mouse (`mouse.mjs`: drag the knob, click the rail, pull both handles, aim the eye, set the pin, let the night run), a contact sheet at each size, and the three pictures of the pinch. Say honestly in the notes what the cloud machine cannot show (glow, soft shadows and smooth movement are drawn in software there) and what was therefore not judged.

**The three things this proves, which were settled on paper:** that nearness can be read on a table seen from the side, with the looking glass; that the table and the orbit scene can be one scene at two scales; and that the band reads as a band. If any of them fails, the builder says so and stops, and the director decides.

## 2. Read first

In this order: the common rules you were given with your task; this file; `DIRECTION.md`, above all sections 3, 4, 10, 12 and 16; your own `levels/<your level>/BRIEF.md`; `lookout/README.md` once the place exists; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/`, `../discovery/`, `../pressable/`, `../explorer/`, `../mars-chapter/shell/` (for `figures.js`), and `../debrief/` for the closing. Read `docs/redesign/CLICKABLE-AND-CLUTTER.md`, whose last section wins over the rest of it.

## 3. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says.
2. **You write no word that a child or a leader reads.** The words come from the writer's file, `WORDS-WRITTEN.md`, by their numbers. Until a sentence has arrived, its place shows its number from `WORDS-NEEDED.md` in square brackets, so that it is plainly a gap, and a picture taken for proof says which words on it are numbers. If you need a sentence that the brief does not list, add it to `game/NEW-WORDS.md` with its place and what it must say, and carry on.
3. You make no design decision. If a condition in the brief cannot be met, stop that item, leave it as it was, and write exactly what is in the way in `QUESTIONS.md`.
4. You may tune a number in a model file by the smallest amount that makes the brief's "results that must come out" come out, or that makes an action comfortable with a real mouse. Write every such change in `QUESTIONS.md`.
5. You change nothing outside `docs/redesign/concepts/orbit-rescue/`. Every shared folder is read and never changed.
6. **You build no effect and no sound of your own.** The shared effects are in `lookout/fx.js` and `lookout/table.js` and the sounds in `lookout/sound.js` (`DIRECTION.md`, section 16, last part). If your level needs one that is not there, ask the builder of `lookout/` to add it there.

## 4. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A join that does not hold, a band, a percentage and an alert belong to Sweep. A smeared photograph belongs to Pip's camera. Florence states what was measured and when. She never joins, predicts, alerts, says how sure she is, or recommends an answer.
- **The record's figures and its tries that can go badly are in the game** as the briefs give them. Discovery Points are never shown as a figure.
- Mouse only. Nothing uses the keyboard or the wheel. Every drag also works as a click and then a click. Build and check at 1280 by 720 and at 1366 by 768 and for no other size. No work for phones or touch.
- Yellow fill is only for things that can be pressed. Only the most likely next press has the turning outline, and a real decision has none. Things that only tell have no pill, box, outline or shadow. Words on the picture are white with a thin dark edge.
- Clear words come before the space they sit in. Never shorten or drop a word to fit; make the place larger and show the result.
- Clocks show figures. Say "check", "plan", "pollution" and "click". Nothing says "trial" or "placeholder".
- Everything a child sees answers the mouse, and toys never look like buttons.
- Sound never carries something the child needs alone.

## 5. Rules that belong to this game

1. **Nothing ever collides, and nobody is ever in danger.** The nearest any two things come is 2 kilometres for satellites and 5 metres for Pip. Tern Island is always warned.
2. **A machine that backs away or changes its answer is right to.** Pip's octagon and Sweep's changing blips are calm. Nobody laughs at either.
3. **Three shapes of line, always:** solid is measured, dashed is worked out, a soft band is a range. No level draws a predicted path of an unreporting object as a single solid line.
4. **Every kind of object has its own shape** as well as its colour (`DIRECTION.md`, section 3).
5. **Nothing in the place is the yellow of a button.** No gold foil. City lights are peach, lamps are copper, flecks are pale sand, dawn is rose and pale copper. The builder of `lookout/` lays a yellow button on the dusk, dawn and table pictures to prove the difference.
6. **The sky is very dark blue with stars, never plain black**, and the room at night is dark and warm, never black. A picture that reads as a black screen with small bright things is not finished.
7. **Figures stand on real surfaces**: the rim glass, the ledge under the Sky Board, Sweep's screen, a sheet on a bench, the plan glass. No white figures across the scene, and no paper card laid flat over a still picture where the brief names a surface.
8. **No main view is flat-on.** The Sky Board is seen along the wall; the table is seen across; the hand-over board is seen a little from the side.
9. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. In level 3 the view turns but the controls stay still on the screen.
10. **The models run on their own clocks**, not on the pictures drawn. A play script waits for states.
11. **The clocks of levels 5 and 6 do not wait**, and stop only for "Pause" and at the held places the briefs name.
12. **In orbit, sound is heard through Pip's radio.** The room's sound closes at a dive and opens at the return.
13. **The Yard is free.** It calls no discovery, shows no mark, figure or clock, and changes no record but its own.
14. **All distances and times are round invented figures.** No speed, thrust or real operating figure is shown anywhere.

## 6. The frame, and the faults of the earlier games that this game must not repeat

1. Measure Florence's band on the built page at both sizes and write it in `lookout/README.md` before any level is arranged. The briefs assume a picture of 1280 by 530 and 1366 by 578.
2. Keep the top left corner for the map button and the top strip, from 100 to 540 across and down to 90, for the discovery slip. Take a picture of every notice at the moment it appears.
3. **Florence's band is never empty**, from the title's first moment to the last picture, and her sentence never asks for a click on a thing that is not yet on the screen.
4. **Nothing pressable lies under anything.** Every plate on the room map, every dot, pennant, destination and place is clicked with the real mouse at both sizes.
5. **Names on the map are always shown.**
6. **A sheet or a shade stops above Florence's band.**
7. **No button can be used before the thing it depends on has happened.**
8. **A click that arrives while a scene is busy is kept or plainly refused**, never silently lost.
9. **The last picture of the closing is taken at both sizes before the closing is built.**
10. **People are close and never stand in front of the thing being judged.** Meet the pixel sizes in your brief.
11. **A subject is never small in an empty sky.** In every view into orbit the thing the level is about is at least 280 pixels across in the near view.
12. **A level file never builds or runs its scene behind the title or the room map.**
13. **No evidence tray stands large and empty during a result.**

## 7. Rendering

Use the pre-installed Playwright Chromium with plain node commands: `NODE_PATH=$(npm root -g) node <script>`, loading Playwright in an ESM script with `createRequire(import.meta.url)('playwright')`. In the cloud container, launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow, and glow and soft shadows may not show, which is the machine and not the game. Do not install Playwright. Take one test picture, look at it yourself and put it right, before any full run. Run one browser at a time. Do not stop a run and delete its pictures; a new run goes to a new pictures folder. If a command is refused or asks for permission, stop and report the exact command. Keep scratch files in a folder of your own, and stop only processes you started, by their ids. Use only the ports the main session has confirmed for this game (`DIRECTION.md`, section 14).

## 8. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** It plays the sample path of your brief from start to finish and saves a numbered picture of every step at 1280 by 720, and at 1366 by 768 with `--size=1366`. It also plays the careless path, and any other path the brief names. When the level gains or loses a step, `play.mjs` and `game/play.mjs` are changed in the same piece of work.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It finds each target on `window.orbit.targets` and then uses only the mouse, at pixel positions: once carefully, and once carelessly (clicks during every animation, glide and dive, double clicks on every button, clicks on every label and figure, a dragged thing dropped outside every target, ten clicks on the empty picture, the story button pressed the moment it appears). The level must never stick, never show an empty band, and never lose a click without an answer. Every drag in the brief is made both as a drag and as a click and then a click.

## 9. Before you report

1. Run both scripts to the end with no page errors, at both sizes.
2. Make one contact sheet of each size.
3. Open your own pictures and judge them honestly against the brief's "Finished when" list and its "Raising the level here" part. For each of the five things (visual, interactive, effects, experience, sound and music), write one sentence in `NOTES.md` on what in your level goes beyond the Mars games and one on what does not yet.
4. Answer the four questions of the proud test in `NOTES.md` (long enough; more activities or scenes; proud; impressed by the experience). If an answer is not a plain yes, repair within the brief and answer again, for up to five rounds. Your yes is a first filter only: a design agent who did not build the game judges it.

## 10. The builder of `lookout/` has these duties

1. Sections 1a and 1b, first, judged.
2. Then everything `DIRECTION.md`, section 14, lists for `lookout/`, with `model-check.mjs` proving every "result that must come out" in every brief, run by plain Node, and its results listed in `lookout/README.md`. No number in this plan has been run.
3. `fx.js`, `table.js` and `sound.js` complete, with a demonstration page that shows and plays every effect and every sound of `DIRECTION.md`, sections 10 and 16, by name.
4. `discoveries.js` and `discoveries-check.mjs`; `handover.js`, so that the hand-over board is made in one place from the record; `record.js`.
5. Every person readable at 150 pixels and at 60 pixels, and Nan readable at 60 pixels in the telephone's picture.
6. The reward pictures for `game/rewards-data.js`: the postcard, its small form, the cover, the badge, the fact's picture and the invitation, as `levels/8-closing/BRIEF.md` and `levels/7-my-space-sustainability-yard/BRIEF.md` describe them.
7. Eight more sample pictures at both sizes, one from each remaining level's main camera at its hour, with the people where the brief puts them: the Sky Board along the wall (level 1); in orbit behind Pip with Moth at 50 metres (level 3); the far side of the table under the lowered lamp (level 4); the whole room in rain (level 5); the table at 05:20 with rose in the window (level 6); the Yard's sky with twelve things (level 7); the doorway at sunrise from outside (level 8); and the room map with all nine plates ringed and named. They are judged before the levels are started.

## 11. The builder of the joined game has these duties

1. It does not start until `explorer/catalogue.js` has a row for `orbit` (`DIRECTION.md`, section 8). If it has none, stop and report.
2. The room map is made from the record every time it is shown; prove it by changing each level's field in turn.
3. Every plate is at least 110 pixels from every other and from the corner button and the row, proved with a ringed picture and a real mouse click on each, at both sizes. Plates that are not open answer a click with their full sentence.
4. The page opens as `docs/redesign/PART-2-SHARED-PLAN.md`, section 9.3, says: `offerStartHere()` before the title; the ending taken up where it was left; the three choices on a finished mission.
5. The mission is complete at the end of Dawn Watch. The closing's plate opens then, whether or not the Yard was opened. A replay keeps the rewards and the Yard's world.
6. The music of `DIRECTION.md`, section 10, with the stand-ins named there until the owner supplies new pieces, and a note in `game/NOTES.md` that says so.
7. `game/play.mjs` plays the whole game three ways: straight through, carelessly, and going back into each level from the room map.

## 12. Where a shared part does not give what is needed

A builder never changes a shared folder and builds no stand-in for the briefing card, the reveal, the three choices, the creative frame, the ending's order, read-aloud, the discovery glass, the debrief board, the questions, clocks, gauges or "Pause". If one of them does not do what a brief expects, stop that item and write it in `QUESTIONS.md`. The world map for the six careers games does not exist yet: "Finish" goes to the game's own room map until it does.

## 13. The order of the work

1. `lookout/`: the sample scene and the signature interaction (section 1), judged.
2. The rest of `lookout/` and its eight sample pictures (section 10), judged.
3. Level 2, Close-Approach Predictor, built out from the signature page.
4. Then these three, which may be built at the same time by different builders: level 1, Orbit Watch; level 3, Robot Inspection Mission; level 0, the opening. With one builder, take them in that order.
5. Level 4, Repair, Reuse or Retire, which needs level 3's photographs.
6. Level 5, Orbital Control Room, which needs the eye and the lane of level 2 and the plan of level 4.
7. Level 6, Dawn Watch, which reuses the scenes and actions of levels 1 to 4.
8. Level 8, the closing, which reads every record. Its last picture comes first.
9. Level 7, My Space Sustainability Yard.
10. The joined game with the room map.
11. Then the proud test by a design agent who did not build the game, a whole play with the mouse by an independent reviewer, repairs, and whole plays at both sizes.

## 14. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete anything. You do not stop a process you did not start. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list, with the paths of the contact sheets at both sizes; what `model-check.mjs` printed; the counts; what the mouse script found; what you listed in `NEW-WORDS.md` and `QUESTIONS.md`; your five pairs of sentences on the level; the four answers of your last proud-test round; and what you did not check.
