# HealthTech Lab: rules for the builders

HealthTech Lab is game 20 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules, the numbers, the effects and the sounds. Builders build exactly what is written. Where this plan is silent a builder stops and asks, and does not decide. Nothing is built until the main session says so.

The owner's standard for this game is higher than for any game before it: "these need to have a higher level and quality of visual, interactive, special effects, experiential design than the last six games", "and sound effects and music". Look, feel, effects and sound are part of the first build, not a later upgrade. `DIRECTION.md`, section 10, says exactly what that means, and every brief has a section "Raising the level in this level" that is as binding as its step-by-step.

## 1. First, before anything else: one sample scene and the signature interaction

These two are built first, by one builder, and are judged against the Mars games before the rest of the Lab or any level is built. If they do not plainly go beyond the Mars games, nothing else is started.

### 1.1 The sample scene

One scene of the place at the full new level: **the Signal Bench at mid-morning from camera place A of level 1**, with Bea at the bench wearing the band, the Signal Wall glowing behind her, and the long room soft beyond. It needs nothing that can be pressed. It must show, all at once:

1. three layers of depth with depth of field: Bea's mug and chair arm soft and near, Bea and her arm sharp, the room and an arched window soft behind;
2. a sunbeam on the floor behind as a soft volume with dust moving in it;
3. the Signal Wall as dark glass with three glowing ribbons that crawl, reflected faintly in the bench top, and its sky-blue light on Bea's face;
4. materials that can be told apart: the wood's grain, the band's weave, the hand's white plastic with its seam, glass, brass, concrete with a soft reflection;
5. soft shadows, and contact shadows under the pads and the mug;
6. life with nothing clicked: pulses running along the three cables, Bea blinking, breathing and glancing at the child, steam from the mug, the printer's moving glow in the background, Rivet crossing the floor;
7. the room tone, and the three quiet signal tones.

Deliver it as a page that can be watched, as six pictures two seconds apart at each laptop size, and as one sound recording or a written note of what plays. On the cloud machine glow and soft shadows may not show in a picture; say so, and the main session has it looked at on a machine with a graphics card.

It is judged by a design agent who did not build it, beside one contact sheet of a Mars game (`../space-station/game/pictures/` or `../mars-base/game/pictures/`), on five questions: does it have more depth; is its light a thing in the room; can each material be named; is it alive before a click; and would a child want to go in. Every answer must be yes.

### 1.2 The signature interaction

**Sliding a sensor pad along Bea's band while the ribbon, the signal pulses, the hand of light and the signal tone answer at every pixel of the drag**, as `levels/1-signal-studio/BRIEF.md` gives it under "Interactive: the signature interaction". It is built in the sample scene, with:

1. one pad that can be dragged along the eight places, with friction, the pull into a place from 12 pixels and the magnetic click, and its click-and-click form;
2. Bea making one movement (the turn) every two seconds;
3. that pad's ribbon drawn from `lab/signal-model.js` at the pad's present position on every picture drawn, so that the bump grows and shrinks as the pad moves;
4. signal pulses whose size follows the strength;
5. the hand of light, which makes the turn when the strength is 0.6 or more and otherwise stays still with a faint outline of the turn;
6. one strap with its three ratchet steps and the fuzz that thins as it tightens, with the hand of light trembling while the fuzz is 0.3 or more;
7. the sounds of each: the slide whose pitch rises with speed, the snap, the ratchet, the signal tone that is pure or rasping or silent, the hand of light's shimmer and crackle.

Deliver it as a page, as `mouse.mjs` that performs the drag with the real mouse, and as nine pictures: the pad at places 8, 7 and half-way between at each of three moments of Bea's turn. It is judged by the same agent on four questions: does the thing answer while the mouse moves and not only afterwards; does the drag have a feel of its own; does each effect show a cause; and is there a sound for each action. Every answer must be yes.

Section 4 of Part 3 asks that one signature interaction of each new mission is prototyped first. This is it.

### 1.3 What is made once and shared

With these two, and before any level, the same builder makes the things every level shares, so that no level makes its own: `lab/fx.js` (every effect in the table of `DIRECTION.md`, section 10, part 3), `lab/lab-sound.js` (every sound in the table of section 11, and the room tone), `lab/feel.js` (friction, snap, ratchet, the heavy lever, the springy ghost, the weight that hangs from the pointer, each with its click-and-click form), `lab/look.js` (depth of field, beams, reflections, the light of each moment of the day), `lab/folk.js`, `lab/hand.js`, `lab/things.js` and `lab/alive.js`. A level that needs an effect, a sound or a drag that is not there adds it to the shared file and says so; it does not write one of its own.

## 2. Read first

Read, in this order: the house rules you were given with your task; `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `lab/README.md` once the Lab exists; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level; `../explorer/README.md` and `../explorer/REWARDS.md` for the opening, the Design Studio, the closing and the joined game; `../debrief/README.md` for the closing; `../mars-chapter/shell/README.md`, the part headed "Figures", for levels that show a clock, a gauge or "Pause". Read `docs/redesign/CLICKABLE-AND-CLUTTER.md`, whose last section wins over the rest of it.

## 3. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says.
2. **You write no word that a child or a leader reads.** The words come from the writer's file, `WORDS-WRITTEN.md`, by their numbers. Until a sentence has arrived, its place holds nothing, or, for a button, the working name from the brief in square brackets so that the page can be played; a picture taken for proof must say which words on it are working names. If you need a sentence that the brief does not list, add it to `game/NEW-WORDS.md` with its place and what it must say, and carry on.
3. You make no design decision. If a condition in the brief cannot be met, stop that item, leave it as it was, and write exactly what is in the way in `QUESTIONS.md`. Where a brief says that an arrangement could not be settled on paper, prove it with one test picture first, and if it fails, stop and say so.
4. You may tune a number in a model file by the smallest amount that makes the brief's "results that must come out" come out, or that makes an action comfortable with a real mouse. Write every such change in `QUESTIONS.md`.
5. You change nothing outside `docs/redesign/concepts/healthtech-lab/`. The shared folders are read and never changed.

## 4. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A suggestion that does not suit, a misreading or an alert belongs to Pip; a fuzzy or missing signal belongs to a sensor pad. Florence draws, names, counts and reports. She never says how sure she is and never recommends an answer.
- **Mouse only**, on laptop screens of 1280 by 720 and 1366 by 768. Nothing uses the keyboard or the wheel. Every drag also works as a click to pick up and a click to put down. Do no work for phones or for touch.
- **The record's measures are shown**, as the briefs give them, always separately and never added up. A try can go badly and is tried again with the level's own button. Discovery Points are never shown as a figure.
- Yellow fill is only for things that can be pressed. Only the most likely next press has the turning outline, and a real decision has none. Things that only tell have no pill, box, outline or shadow. Words on the picture are white with a thin dark edge.
- Clear words come before the space they sit in. Never shorten or drop a word to fit; make the place larger and show the result.
- Clocks show figures. Nothing says "trial" or "placeholder". Say "check", "plan" and "click".
- Everything a child sees answers the mouse, and toys never look like buttons.
- Sound never carries something the child needs alone. Every sound in `DIRECTION.md`, section 11, has its picture, and each level is played once with the sound off as part of its proof.

## 5. Rules that belong to this game

1. **Nobody is a patient and nothing is a diagnosis.** No screen, label, file name that a child could see, or sound says or shows why a person uses the hand. The words in the list in `DIRECTION.md`, section 1, are never on a screen.
2. **A mark is about the device, never about a person.** A tick, dash, cross or triangle stands on a part of the device or on a thing, never on a person, a face or a body. No person has a score, a rank, a bar or a percentage, and no two people are ever compared by a figure.
3. **Nothing is called normal or standard.** The first set-up is "the first try" in every file and on every screen.
4. **People are never hurt or made foolish.** Too tight is a face, a sentence and a pale line on the cuff. A spill is water. A person whose task did not go right reacts to the device, not to themselves.
5. **A person answers when clicked.** Where a brief gives a person a yellow shoulder ring, the ring is always there while that step lasts, and the answer comes within a fifth of a second.
6. **The three things are kept apart.** Wherever a signal, Pip's suggestion and a person's wish are on one screen, each has its own place, its own colour (sky blue or the pad's colour; teal; coral) and its own word, and they never share a card.
7. **Nothing in the Lab is the yellow of a button.** No brass is polished to yellow, no note is yellow, no lamp or sunbeam is yellow. Sun is peach or copper; lamps are warm white.
8. **The models run on their own clocks**, not on the pictures drawn, because the cloud machine draws one or two pictures a second. This matters most for Bea's movements, the lever, the day's clock and the two camera moves of the opening and the closing.
9. **The camera never moves while the child holds something**, and never cuts. Each brief names its camera places; there are no others.
10. **The Design Studio is free.** It calls no discovery, shows no mark, asks for nothing about the child and changes no record but its own.
11. **Nothing is measured from the child.** No microphone, camera, typing or timing of the child is used for anything. Every signal is made by the model.

## 6. The frame, and the faults of earlier games that this game must not repeat

1. Measure the height of Florence's band on the built page at both sizes and write it in `lab/README.md` before any level is arranged.
2. Keep the four parts of the frame for their own things (`DIRECTION.md`, section 13). Take a picture of every notice at the moment it appears, with the things round it.
3. **Florence's band is never empty**, from the first moment of the arrival to the last picture, and her sentence never asks for a click on a thing that is not yet on the screen.
4. **Nothing pressable lies under anything.** Every plate on the Lab map and every landing plate of the final challenge is clicked with the real mouse at both sizes.
5. **Names on the map are always shown.**
6. **A sheet stops above Florence's band**, and a sheet that opens at the right never covers a face that the child is reading.
7. **No button can be used before the thing it depends on has happened.**
8. **A click that arrives while a scene is busy is kept or plainly refused**, never silently lost.
9. **The last picture of the closing is taken at both sizes before the closing is built.**
10. **People are close.** Meet the pixel sizes in your brief. If a face cannot be read, the picture is not finished.
11. **A level file never builds or runs its scene behind the title screen.**
12. **Evidence is in the scene.** If you find yourself laying a flat card over a still picture to show a result, stop: the brief says where in the scene that evidence lives.

## 7. Rendering

Use the pre-installed Playwright Chromium. In the cloud container, launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow, and glow, depth of field and soft shadows may not show, which is the machine and not the game. Say in your report which effects you could not see in your own pictures, so that they are looked at on a machine with a graphics card. Do not install Playwright. Run plays and pictures with `NODE_PATH=$(npm root -g) node <script>`, one browser at a time, with plain node commands only. If a command is refused or asks for permission, stop and report the exact command. Take one test picture before any full run. Keep scratch files in a folder of your own and stop only processes you started, by process id.

## 8. What a level delivers

1. `index.html`, its scripts, `play.mjs` (the sample path and `--careless`), `mouse.mjs` (the real mouse on each main action, by dragging and by click and click), `pictures/` and `NOTES.md`.
2. `window.lab` with `step`, `record()`, `counts` and what the brief lists; `?speed=N`, `?at=<name>` and `?next=<words>`; and the two messages to the page that holds it.
3. One contact sheet for each laptop size, with a picture for every item of the brief's "Finished when".
4. In `NOTES.md`, a section "Raising the level" with one line for each of the five parts that says what was built and what could not be seen or heard on the cloud machine.
5. One play with the sound off, and a line in `NOTES.md` that says nothing was lost by it.
6. The model check's printed results, where the level has a model.

## 9. The four questions, and who judges

When a level is finished its builder answers the four questions (is it long enough, does it need more activities or scenes, are you proud of it, are you impressed by the experience). A builder's own yes is a first filter only. The judgment is made by a design agent who did not build the level, from the pictures and the page, against `DIRECTION.md`, section 10, and against a Mars game's contact sheet. For this game that agent also answers a fifth question for each level: does it go beyond the Mars games in each of the five parts, and where does it not.

## 10. Checks that every level passes

1. Both laptop sizes, nothing cut, nothing covered.
2. Every yellow thing is pressable and every pressable thing is yellow; exactly one turning outline, or none where the brief says none.
3. Every person in the picture is at the brief's size, has a face that can be read, and is animated.
4. The picture is alive in two pictures taken two seconds apart with nothing clicked.
5. Each main action's continuous answer is proved by three pictures taken during one drag.
6. Each discovery is made by the brief's action once and never again, and its slip covers nothing pressable.
7. No word on the screen is a builder's, except working names in square brackets that the notes list.
8. The record is written as the brief gives it, and the level plays alone from the ready-made record.

## 11. Things a builder must not do

Do not add a card, strip or column to hold evidence that the brief puts in the scene. Do not replace a drag with a list of buttons because the drag is harder to build. Do not cut the life between moments (the day's quiet minutes, the people's small business) to save time. Do not write a sound, an effect or a drag in a level's own folder. Do not reuse the four Eco Town pieces of music as if they were this game's music: they are stand-ins, and `game/NOTES.md` must say so. Do not show a figure for discoveries. Do not commit.

## 12. Where a shared part does not exist yet

- **The catalogue row.** `../explorer/catalogue.js` has no row for this game. Before the opening, the Design Studio, the closing or the joined game is built, check whether `entry('health')` exists. If it does not, stop those four and report; the main session has the row added (id `health`, prefix `healthtech`, page `healthtech-lab/game/index.html`). The Lab and levels 1 to 6 do not need it, except for the one call `mission('health').complete(DISCOVERIES)` at the end of level 6, which is wrapped so that the level still plays alone and writes `delivery` whether or not the row exists.
- **The concept label** for the Passport comes from `../explorer/words.js`. Until it is there, `REWARDS.concept` holds the writer's W-R3.
- **Where "Finish" goes** is `FINISH_TO` in `lab/where.js`. Until the design agent for the six games names a place, read from Community Planners' joined game how it reaches the AI Lab start page, and use that address.
- **A map of the six games, their chapter and the Passport's growth** are not this game's. Build no stand-in.
- **Music.** New pieces are asked of the owner. Until they arrive, `game/music.js` names six moments (`arrival`, `working`, `thinking`, `stakes`, `final`, `creative`) and maps each to the stand-in in `DIRECTION.md`, section 11, so that new files can be put in without touching a level.
- **New sound recordings.** Until they arrive, the made stand-in in the table is used. `lab/lab-sound.js` keeps one table of names to sources, so that a recording replaces a made sound in one place.

## 13. The order of building

1. **The sample scene and the signature interaction** (section 1), judged, and reworked until every answer is yes.
2. **The Lab**: the rest of `lab/`, with the shared effects, sounds, feels and people, the six models and `model-check.mjs`, the ledger and `discoveries-check.mjs`, and eleven sample pictures at both laptop sizes: one from the main camera place of each of the nine levels at its moment of the day with the people where the brief puts them, one of the Lab map, and one of the cover. They are judged by somebody other than the builder against the Mars games, and the Lab is reworked until each is a picture to be proud of. Three arrangements in this plan were not settled on paper and are proved here first with a test picture each: the ghost against the dim Pattern Table (level 3), the wide view of the final challenge with its four landing plates (level 6), and the Fitting Corner's device with its five controls on each of the four testers (level 4).
3. **Level 1, Signal Studio**, whole, because it grows out of the signature interaction. Its `ANSWERS.md` by an independent design agent gives rules "for every later level".
4. **Levels 2, 3, 4 and 5 and the opening**, which may be built at the same time by different builders.
5. **Level 6, the final challenge**, which uses the actions of levels 1 to 4.
6. **Level 8, the closing**, and then **level 7, the Design Studio**.
7. **The joined game** in `game/`, with the Lab map, `rewards-data.js`, the reward pictures, `music.js` and `play.mjs`.
8. A whole play at 1280 by 720 and at 1366 by 768; the proud test of the whole game by a design agent who did not build it; a whole play with the real mouse by an independent reviewer; repairs; and the release check. Nothing is released without the owner's word.
