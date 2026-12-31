# Ocean Robotics Lab: rules for the builders

Ocean Robotics Lab is game 19 of the AI Lab. One director made every design decision. Builders build exactly what is written and make no design decisions of their own. Where this plan is silent, or a condition cannot be met, a builder stops that item and writes exactly what is in the way in `QUESTIONS.md`.

The owner said of the six new games: "these need to have a higher level and quality of visual, interactive, special effects, experiential design than the last six games", and added "and sound effects and music". Section 5 of `DIRECTION.md`, "Raising the level", is therefore not an extra. A level that plays correctly but looks, moves or sounds like a Mars level is not finished.

## 1. First: the sample scene and the signature interaction

Nothing else is built until both of these have been judged, by someone who did not build them, against the Mars games' contact sheets (`../<game>/game/pictures/`), and reworked until each is plainly beyond them.

### 1.1 The sample scene

Build only as much of `reef/` as this one scene needs: the sea with its six moving layers, the top two terraces of Saddle Rise with coral, fish and rubble, Puffin with its lamps, arm and tether, and `fx.js` with the lamp reveal, the silt cloud and the tether.

The scene: Puffin hovering 2 metres above the Broken Garden at 80 metres down, seen from 4 metres away and a little below, three quarters from the front. Its two lamp beams cross a patch of living coral, which shows in full colour inside the beams and in blue-grey outside them. The orange tether rises out of the top of the picture. A school of twelve fish crosses behind. The far terraces fade into blue. The bright round window of the surface is in the top right.

Deliver, at 1280 by 720 and 1366 by 768, with Florence's band in place and empty of words:

1. The scene with the lamps on.
2. The same with the lamps off, to prove that colour comes only from the lamps.
3. The same two seconds after Puffin has dropped to the bed at full speed, with the silt cloud rolling out.
4. A film or a row of eight pictures, a quarter of a second apart, that shows the light shafts, the specks, the fish and the tether moving.

Take these on a computer with a graphics card. The cloud machine draws in software and shows no glow, no soft shadows and no shafts; pictures from it cannot be judged for this purpose. If no such computer is available to you, deliver the cloud pictures, say plainly what they cannot show, and stop.

### 1.2 The signature interaction

Build leg 1 of ROV Pilot School alone (`levels/1-rov-pilot-school/BRIEF.md`, steps 4 and 5): the control room, the console with the stick, the thruster lever and the height lever, Puffin's camera feed, the side view, the three gauges, the gully and the ridge, the silt cloud on the feed, the thruster sound that follows the stick, and the leg strip. It needs no words, no discoveries and no record.

Deliver a page that a person can fly with a real mouse, a `mouse.mjs` that flies it by pixel positions both ways, and pictures of the feed clear, half clouded and blind, at both sizes. A person must fly it on a computer with a graphics card and say whether the stick feels good, before any other level is started. Tune the numbers of `reef/pilot-model.js` until it does, and write every change in `QUESTIONS.md`.

## 2. The order after that

1. The rest of `reef/`: the Tern and its three rooms, the three people, Plotter and Conch, the whole of Saddle Rise, the models with `model-check.mjs`, `chart.js`, `discoveries.js` with its check, `reef-sound.js` with every sound of the table in section 10 of the direction, and `alive.js`. With it, nine more sample pictures at both sizes, one for the main view of each level 0 to 8, each judged before its level is built.
2. ROV Pilot School (level 1), finished.
3. Seafloor Mapper (level 2) and Reef Repair Crew (level 3), which may be built at the same time by different builders.
4. Ocean Sound Lab (level 4) and The Launch (level 0).
5. Expedition Command (level 5), which needs the chart from levels 1 to 4.
6. The Deep Dive (level 6), which reuses the desk, the sonar, the claw and the plan.
7. The closing (level 8), then My Underwater Research Station (level 7).
8. The joined game, with the chart as its map and the three shared choices.

## 3. What you may and may not decide

1. You write no word that a child or a leader reads. Words come from `WORDS-WRITTEN.md` by their numbers in `WORDS-NEEDED.md`. Until a sentence has arrived its place is empty, or, for a button, holds its working name in square brackets so that the page can be played. A sentence you need that is not listed goes into `game/NEW-WORDS.md` with its place and what it must say.
2. You may tune a number in a model file by the smallest amount that makes a brief's "results that must come out" come out, or that makes an action comfortable with a real mouse. Write every such change in `QUESTIONS.md`. That is tuning, not design.
3. You change nothing outside `docs/redesign/concepts/ocean-robotics-lab/`. The shared folders (`level-kit`, `pressable`, `discovery`, `instruct`, `debrief`, `explorer`, `world`, `mars-chapter/shell`) are read and never changed.
4. Ports: the main session gives this game a range. Level n uses the range's first port plus n.

## 4. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A guess or a mistake belongs to Plotter or to Conch. Florence states facts and never recommends.
- **The record's figures are shown** with their words, and a dive can go badly and be tried again. Discovery Points are never shown as a figure.
- **Mouse only.** No keyboard and no wheel. Everything that can be dragged can also be picked up with one click and put down with another. Build and check at 1280 by 720 and 1366 by 768 and at no other size.
- **Yellow fill is only for things that can be pressed.** Only the most likely next press has the turning outline; a real decision has none. Things that only tell have no pill, box, outline or shadow.
- **Clear words come before the space they sit in.** Never shorten a word to fit; make the place larger.
- **Clocks show figures.** Say "check", "plan", "click" and "pollution".
- **Everything a child sees answers the mouse**, and toys never look like buttons.

## 5. Rules that belong to this game

1. **Nobody goes into the water**, and no person is ever in danger, afraid or blamed.
2. **No animal is touched, chased or named by kind.** The game says "an animal", "a fish", "a large animal". A reference film or a tray never names a kind of animal.
3. **The sea is never black.** A picture that reads as a dark screen with small bright things is not finished. Far things fade to blue, not to black.
4. **Colour under water comes only from lamps.** Do not light the reef with a white general light to make it prettier.
5. **Nothing in the place is the yellow of a button.** Puffin is coral red, its tether orange, the Tern white and teal.
6. **Debris is never pretty**, and the mended reef in lamp light is the most beautiful thing in any picture that holds both.
7. **No real recording of an animal or a ship** is used. Every clip is made in the browser from `reef/clips.js`.
8. **Sound never carries meaning alone.** Play every level once with the sound off before you report.
9. **The models run on their own clocks**, not on the pictures drawn.
10. **The stopwatch is never praised.** No sentence, mark or result line says that a shorter time is better.
11. **The research station is free.** It calls no discovery, shows no mark and changes no record but its own.
12. **A dive can fail; nothing is lost for good.** Puffin is always brought home, by its own power or by the winch.

## 6. The frame, and faults of earlier games that this game must not repeat

1. Measure Florence's band on the built page at both sizes and write it in `reef/README.md` before any level is arranged.
2. Keep the four parts of the frame for their own things (direction, section 9). Take a picture of every notice at the moment it appears, with the things round it.
3. Florence's band is never empty, and her sentence never asks for a click on a thing that is not yet on the screen.
4. Nothing pressable lies under anything. Click every plate of the chart with the real mouse at both sizes.
5. A card, a sheet or a shade stops above Florence's band, and no card runs past the edge of the evidence column.
6. No control can be used before its instructions have ended.
7. A click that arrives while a scene is busy is kept or plainly refused, never silently lost.
8. A level's title, shown at its start, never lies over a bubble, a face or a gauge.
9. The briefing card covers no gauge that the child is about to be asked to look at.
10. The camera never moves while the child holds anything, and a held thing stays exactly under the pointer.
11. A level file never builds or runs its scene behind the title screen, the chart or the world map.
12. Ground never ends in a flat band at the bottom of a picture; carry the terraces on or lower the camera.

## 7. Rendering and scripts

Use the pre-installed Playwright Chromium and do not install it: `NODE_PATH=$(npm root -g) node <script>`, with `createRequire(import.meta.url)('playwright')` in ESM scripts. On the cloud machine launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Run one browser at a time, take one test picture before any full run, and write a new run to a new pictures folder. Use plain node commands only; if a command is refused or asks for permission, stop and report the exact command.

Each level has two scripts. `play.mjs` plays the brief's sample path and its careless path and saves a numbered picture of every step, at both sizes. `mouse.mjs` uses only the mouse at pixel positions (targets may be published on `window.reef.targets` for this purpose only), plays the level carefully once and carelessly once: clicks during every move, double-clicks every button, clicks every label and gauge, puts a held thing down outside every target, and clicks the empty picture ten times. The level must never stick, never show an empty band and never lose a click without an answer.

## 8. Shared parts

- **Records, the stamp and a new attempt:** `mission('ocean')` of `../explorer/record.js`. If the catalogue has no row for `ocean` yet, stop and report; do not add one.
- **The offer of Game 0, the briefing card, the ending in its order, the reveal, the three choices, the creative frame and the speaker:** `../explorer/` as section 9 of `docs/redesign/PART-2-SHARED-PLAN.md` gives the calls. The game gives `game/rewards-data.js` and the six reward pictures.
- **Clocks, gauges, confidence, "Pause" and the failed-try mark:** `../mars-chapter/shell/figures.js`. Use `gauge({ shape: 'power' })` for the battery and `sure({ name: 'Conch' })` for Conch.
- **Discoveries, instructions, the debrief and the questions:** `../discovery/`, `../instruct/`, `../debrief/`.
- **The title and the world map:** `titleBeat()` of `../world/title.js`. The address of the world map for the six new games is given by their agreement; until it exists, the round world button and "Finish" go to `../../world/index.html?from=ocean` and this is written in `QUESTIONS.md`.
- If a shared part does not do what a brief expects, stop that item and write it in `QUESTIONS.md`. Build no stand-in.

## 9. Before you report

1. Run both scripts to the end with no page errors, at both sizes, and make one contact sheet of each.
2. Open your own pictures and judge them against the brief's "Finished when" list and its "Raising the level here" section.
3. Play the level once with the sound off, and write what, if anything, could not be done.
4. Answer the four questions of the proud test in `NOTES.md` as a child of 10 would see the level. Your yes is a first filter only; a design agent who did not build the game judges it.

You do not commit, push, publish or deploy. You delete nothing and stop no process you did not start. Report in full sentences: what you built, the result of each item of "Finished when" with the paths of the pictures, what the mouse script found, what is in `NEW-WORDS.md` and `QUESTIONS.md`, and what you did not check.
