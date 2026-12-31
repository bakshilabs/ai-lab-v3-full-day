# Immersive Worlds Studio: rules for the builders

Immersive Worlds Studio is game 23 of the AI Lab, for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules, the numbers, the effects and the sounds. Builders build exactly what is written. Where this plan is silent a builder stops and asks, and does not decide. Nothing is built until the main session says so.

The owner said of this game and its five sisters: "these need to have a higher level and quality of visual, interactive, special effects, experiential design than the last six games", and then "and sound effects and music". The last six games are the Mars chapter. Matching them is not enough. So the first two things built, before anything else, are one sample scene at the full new level and the signature interaction with its effects and sounds, and both are judged against the Mars games.

## 1. First of all: the sample scene and the signature interaction

Nothing else is started until both of these have been judged, by someone other than the builder, to go beyond the Mars games. The pictures to compare them with are the contact sheets in `../space-station/game/pictures/`, `../mars-base/game/pictures/` and `../mars-signal-crisis/game/pictures/`.

**A. The sample scene.** The hall in the morning with the visor on, as in step `visor-on` of the opening (`levels/0-opening/BRIEF.md`): the brick tram shed with five beams of light and dust in them, the polished floor with its reflections, haze at the far end, Marisol and Tunde at their sizes, Biscuit, and the whale of light swimming down the hall, glowing, lighting the brick, reflected in the floor and throwing no shadow. With it, the same picture half a second into the visor wipe, with the real layer on one side and both layers on the other, and the same picture with the visor off. Each at 1280 by 720 and at 1366 by 768, with Florence's band in place and empty of words. The scene must also be opened on a page where the whale swims and the visor button works, with the visor's two sounds, the whale's call and the hall's background sound, so that it can be judged moving and heard on a laptop with a graphics card.

It passes when a person looking at it beside any Mars picture says without being asked that this one has more depth, more light and more life, and when nothing in it is a flat scene with cards over it.

**B. The signature interaction.** The walk-round of Spatial Anchors, steps 1 to 4 of `levels/2-spatial-anchors/BRIEF.md`, as a prototype: the Sample Room at midday, the floor ring with its handle and two arrow buttons, the room turning with the hand with weight and glide, the sign sliding from its ghost on its stretching thread with the centimetres counting on it, the fern that does not move, and Tack's sweep leaving its dots, with the rolling sound that follows the hand, the ticks every 30 degrees, the string sound of the thread and the sweep's ticks. Tunde is in it. No words are needed; working names stand where buttons are.

It passes when the turn follows the hand within a quarter of a second on a laptop with a graphics card, the slide can be seen plainly at 60 degrees, the same row is written by dragging and by the arrow buttons, and a person who tries it wants to turn the room again.

**What the first builder makes for A and B, and no more:** `studio/layout.js`, the hall and the Sample Room of `studio/studio.js`, `studio/layers.js`, Marisol and Tunde in `studio/folk.js`, Tack and Biscuit in `studio/machines.js`, the effects of `studio/fx.js` that A and B use (the visor wipe, materialise, Tack's sweep, the anchor pin and its roots, the ghost and the thread), `studio/anchor-model.js` with its part of `model-check.mjs`, and the sounds of `studio/studio-sound.js` that A and B use.

If either cannot be brought to pass in three rounds, the builder stops and says exactly what stands in the way.

## 2. Read first

Read, in this order: the house rules you were given with your task; `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `studio/README.md` once the studio exists; `../level-kit/README.md`; `../instruct/README.md` and `../discovery/README.md`; `../explorer/README.md` and `../explorer/REWARDS.md` for the opening, the creative play, the closing and the joined game; `../debrief/README.md` for the closing; `../mars-chapter/shell/README.md` for figures, Nod's confidence and "Pause"; and `docs/redesign/CLICKABLE-AND-CLUTTER.md`, whose last section wins over the rest of it.

## 3. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says.
2. **You write no word that a child or a leader reads.** The words come from the writer's file, `WORDS-WRITTEN.md`, by their numbers. Until a sentence has arrived its place holds nothing, or, for a button, the working name from the brief in square brackets so that the page can be played; a picture taken for proof must say which words on it are working names, and no such page is ever released. If you need a sentence that the brief does not list, add it to `game/NEW-WORDS.md` with its place and what it must say, and carry on.
3. You make no design decision. If a condition in a brief cannot be met, stop that item, leave it as it was, and write exactly what is in the way in `QUESTIONS.md`.
4. You may tune a number in a model file by the smallest amount that makes the brief's "results that must come out" come out, or that makes an action comfortable with a real mouse. Write every such change in `QUESTIONS.md`.
5. You change nothing outside `docs/redesign/concepts/immersive-worlds-studio/`. The shared folders are read and never changed.

## 4. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** An estimate, a slip, a mix-up or a doubt belongs to Tack or to Nod. Florence states facts and counts. She never says how sure she is and never recommends an answer. Nod's confidence stands beside Nod's name, and `sure()` refuses Florence's.
- **Mouse only.** Nothing uses the keyboard, the wheel, a held-down button, a microphone or a camera. Voices and movements are made examples that the child starts with the mouse. Build and check at 1280 by 720 and at 1366 by 768, and for no other size.
- **The record's figures are shown** where the briefs give them: centimetres of slip, Nod's percentage, visitors out of the group, seconds of waiting, question marks and the clock of Opening Day. A test can go badly and is tried again with the level's own button. Discovery Points are never shown as a figure; the child sees discoveries.
- Yellow fill is only for things that can be pressed. Only the most likely next press has the turning outline, and a real decision has none. Things that only tell have no pill, box, outline or shadow. Words on the picture are white with a thin dark edge.
- Clear words come before the space they sit in. Clocks show figures. Say "check", "plan" and "click".
- Everything a child sees answers the mouse, and toys never look like buttons.
- Sound never carries alone something the child needs. Every level's sample path is also played with the sound off and must be followed from the screen.

## 5. Rules that belong to this game

1. **Two layers, always told apart.** Real things are matt, warm and throw soft shadows. Digital things glow from inside, have a bright rim, throw coloured light, are reflected in the floor and throw no shadow. A picture in which a child could not say which is which is not finished.
2. **No digital glow is yellow or gold.** The digital colours are teal, leaf green, coral, magenta-pink, violet and white. The sun's beams are pale gold dust in air, never a filled yellow shape, and nothing in them could be taken for a button.
3. **A visitor is never the problem.** The striped bar rises at the thing in the way, never at a person. No visitor looks sad, ashamed or foolish. A visitor says plainly what got in the way and tries again gladly. The views through a visitor's visor show the world's fault from where that person stands, with no label; if one reads as making a show of a person, stop and ask.
4. **A machine that is not sure is not mocked.** Tack and Nod are earnest. Nobody laughs at them; people laugh with each other at what happened.
5. **Nobody wears a closed headset**, and nothing suggests that a child needs to buy anything. Visors are light and open.
6. **The models run on their own clocks**, never on the pictures drawn. A run of a crowd is computed whole and then shown, so that it can be run backwards.
7. **The camera moves with purpose and never while the child holds or drags anything**, except the floor ring of Spatial Anchors and the rim of the Sandbox, where the view is the thing held.
8. **Evidence is in the world.** Routes are ribbons on the floor, waits are pools, slips are ghosts and threads, what was said is a ribbon in the air. Do not replace any of these with a card or a list. Paper is for a person's own words and for result lines.
9. **The creative play is free.** It calls no discovery, shows no mark or count and changes no record but its own.
10. **No level is a flat scene with cards over it.** Every picture has something near, the action in the middle and the hall behind, two kinds of light, and something moving before the child does anything.

## 6. Effects, hand actions and sounds are made once

- **Effects** live in `studio/fx.js`, one function for each row of the table in section 5.3 of the direction. A level calls them and makes none of its own. If a level needs an effect that is not there, the builder adds it to `studio/fx.js` and to the table's list in `studio/README.md`, so that the next level can use it.
- **Hand actions** that Opening Day uses again are written as modules in the level that first needs them and imported, not copied: `levels/1-world-builder/act-path.js` and `act-piece.js`, `levels/2-spatial-anchors/act-ring.js` and `act-pin.js`, `levels/3-gesture-and-voice-lab/act-pose.js`, `act-dial.js` and `act-lever.js`, `levels/4-access-for-every-explorer/act-tool.js` and `their-way.js`, and `levels/5-beta-launch/act-handle.js`, `act-note.js` and `act-ghost.js`. Each takes the scene and the model it works on and nothing of its own level.
- **Sounds** live in `studio/studio-sound.js`, one function for each row of the table in section 10 of the direction, all made in the browser. Sounds that follow the hand (the ring's rolling, the thread's string, the dial's murmur, the handle's ratchet) take a value from 0 to 1 and change while it changes. **Music** lives in `studio/music.js`, which plays the piece for each part of the hour from the table in section 10, with its layers, its thinning and its visor-off version, and uses the stand-in pieces until the owner supplies others. The joined game's notes must say that the stand-ins are stand-ins.

## 7. The frame, and the faults of earlier games that this game must not repeat

1. Measure the height of Florence's band on the built page at both sizes and write it in `studio/README.md` before any level is arranged.
2. Keep the four parts of the frame for their own things: the top left corner for the map button, the top strip for the discovery slip, the evidence column for strips and cards, and the band for Florence and the tray. Take a picture of every notice at the moment it appears.
3. Florence's band is never empty, and her sentence never asks for a click on a thing that is not yet on the screen.
4. Nothing pressable lies under anything. Every plate on the studio map is clicked with the real mouse at both sizes.
5. Names on the map are always shown.
6. A card, a sheet or a shade stops above Florence's band.
7. No button can be used before the thing it depends on has happened.
8. A click that arrives while a scene is busy is kept or plainly refused, never silently lost.
9. The last picture of the closing and the lift out through the skylight are each pictured at both sizes before their levels are built.
10. People are close. Meet the pixel sizes in your brief. In the two wide views the Gallery glass must show faces large.
11. A level never builds or runs its scene behind the title.
12. No square bracket, id or stand-in is ever read by a child.

## 8. Rendering

Use the pre-installed Playwright Chromium, with plain node commands. In the cloud container drawing is in software and slow, and glow, reflections and soft shadows may not show; that is the machine and not the game, and the builder never weakens a scene to suit it. Say in your report which effects could not be seen in the cloud, so that they are judged on a laptop with a graphics card. Take one test picture before any full run. Run one browser at a time. Do not stop a run and delete its pictures; a new run goes to a new pictures folder. If a command is refused or asks for permission, stop and report the exact command.

## 9. Two scripts, and what each proves

**`play.mjs` proves the story** and is part of the level. It plays the sample path in the brief and the other paths the brief names, and saves a numbered picture of every step at 1280 by 720, and at 1366 by 768 with `--size=1366`. When a level gains or loses a step, a page or a button, its `play.mjs` and `game/play.mjs` change in the same piece of work.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It finds each target on the screen (the level may publish their positions on `window.studio.targets` for this only) and uses only the mouse, once carefully and once carelessly: clicking during every animation, double-clicking every button, clicking every label and figure, dropping every carried thing outside every target, dragging the ring, the dial and the handle past their ends, and pressing the story button the moment it appears. The level must never stick, never show an empty band and never lose a click without an answer.

## 10. Before you report

1. Run both scripts to the end with no page errors, at both sizes, and once with the sound off.
2. Make one contact sheet at each size.
3. Open your own pictures and judge them against the brief's "Finished when" list and against section 5 of these rules.
4. Answer the four questions of the proud test in `NOTES.md`, as a child of 10 or 11 would see the contact sheets: is the level long enough, does it need more activities or scenes, are you proud of it, and are you impressed by the experience a child will have? Then answer a fifth: does this level go beyond the Mars games in what is seen, in what the hand does, in its effects and in its sounds? If an answer is not a plain yes, write what stands in the way, repair it within the brief and answer again, for up to five rounds. Your yes is a first filter only; a design agent who did not build the game judges it.

## 11. The order of building

1. **The sample scene and the signature interaction** of section 1, judged.
2. **The rest of `studio/`:** the whole building, the Rainforest's pieces, the six visitors, Nod, every effect and sound, the six models with `model-check.mjs`, `world.js`, `wall.js`, the ledger with its check, and the record. With it, nine more sample pictures at both sizes, one from each level's main camera at that level's time of day with the people where the brief puts them, and one of the studio map with its nine plates ringed and named: the building view of World Builder with the grown Rainforest; the walk-through at Lena's shoulder; the Lab with a ribbon in the air; the queue at the Gate; a tour with a barrier; the Gallery with five ribbons; the hall on Opening Day; the Loft; the wall in the evening. They are judged before any level is built. Three arrangements were settled on paper only and are proved first: the walk-through view among tall pieces, the Gallery view with people at 48 pixels and the Gallery glass, and the lift out through the skylight.
3. **Spatial Anchors** (level 2), finished from its prototype.
4. **World Builder** (level 1) and **Gesture and Voice Lab** (level 3), which may be built at the same time by two builders.
5. **Access for Every Explorer** (level 4), which needs the world of level 1 and the controls of level 3.
6. **Beta Launch** (level 5).
7. **The opening** (level 0), which grows from the sample scene.
8. **Opening Day** (level 6), which imports the hand actions of levels 2 to 5.
9. **The closing** (level 8).
10. **The other two settings' pieces**, then **My Immersive World** (level 7), museum theme first.
11. **The joined game** with the studio map, the briefing card, the ending and the three choices.
12. The proud test of the whole game by a design agent who did not build it, a whole play with the mouse by an independent reviewer, repairs, and the release check.

## 12. Shared parts, and what to do where one does not exist

A builder never changes a shared folder and builds no stand-in for a shared part.

- **The record, the completion and the stamp:** `mission(id)` of `../explorer/record.js`. The id `worlds` and the prefix `immersive` are proposals; if the catalogue has no entry for this game when the joined game is built, stop that item and ask.
- **The briefing card:** `briefing()` of `../explorer/briefing.js`.
- **The reveal, the three choices, the creative frame and the order of the ending:** `reveal()`, `finishedChoices()`, `creativeFrame()`, `invite()` and `closing()` of `../explorer/`. The first builder supplies the postcard's picture, the cover picture and `badge.draw`.
- **Read-aloud:** the speaker button of `../explorer/speak.js` beside every essential text.
- **Figures, Nod's confidence, "Pause" and the mark of a try that went badly:** `../mars-chapter/shell/figures.js`.
- **The map of the six careers games and the Passport's new entries:** build nothing. "Finish" and the round button at the top left of the studio map go to the game's own title until the main session names the address.
- If a shared part is missing or does not do what a brief expects, stop that item and write it in `QUESTIONS.md`.

## 13. The builder of the joined game has seven more duties

1. The studio map is made from the record every time it is shown, with the child's world on its Stage. Prove it by changing each level's field in turn.
2. Florence's words on the map are chosen by the same record.
3. Every plate is at least 110 pixels from every other and from the corner button and the row, proved with a ringed picture and a real click on each, at both sizes.
4. Plates that are not open answer a click with their full sentence.
5. The closing's plate opens as soon as Opening Day is done, whether or not the creative play was opened.
6. The mission is complete at the end of Opening Day, and "Start a new game" never takes away what the reveal has recorded as earned, nor the Sandbox.
7. `game/play.mjs` plays the whole game three ways: straight through, carelessly, and going back into each level from the studio map.

## 14. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete anything. You do not stop a process you did not start. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list, with the paths of the pictures at both sizes; the counts; what the mouse script found; which effects and sounds could not be judged in the cloud; what you listed in `NEW-WORDS.md`; your five answers; what is in `QUESTIONS.md`; and what you did not check.
