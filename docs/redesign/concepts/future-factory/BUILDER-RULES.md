# Future Factory: rules for the builders

Future Factory is game 22 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules, the numbers, the effects and the sounds. Builders build exactly what is written. Where this plan is silent a builder stops and asks, and does not decide. Nothing is built until the main session says so.

The owner said of this game and its five sisters: "these need to have a higher level and quality of visual, interactive, special effects, experiential design than the last six games", and added "and sound effects and music". The last six games are the Mars chapter. Matching them is not enough. That is why these rules begin with two things that are judged against the Mars games before any level is built.

## 1. First of all: one sample scene and the signature interaction

Nothing else is started until both of these have been judged, by someone other than their builder, against the contact sheets of the Mars games (`docs/redesign/concepts/mars-base/game/pictures/`, `space-station/game/pictures/` and the others), and found to be plainly beyond them.

### 1.1 The sample scene: the door going up

The first builder builds `works/` far enough to show one scene at the full new level, and no further: the hall of `DIRECTION.md`, section 4, with its brick, its reflecting floor, its roof glass, the light shafts with dust, the haze, the three people, the four machines idling, Bolt, and the Glowbug; and from `works/fx.js`, `shafts()`, the reflecting floor and glass, the haze and `glow()`.

It delivers, each at 1280 by 720 and at 1366 by 768, with Florence's band in place and empty of words, in `works/pictures/sample/`:

1. Outside, the door closed, one line of light under it, wet cobbles.
2. The door half up, light on the cobbles, a shaft inside.
3. Inside, the camera at rest as in the opening's `team`: Marit at 300 pixels, Teo and Hana at 150, the line going back into haze, every machine in the middle of its waking.
4. The same view four seconds later, to show that the place moves by itself: what has changed between the two pictures is listed beside them.
5. The try-out bench close up with a Glowbug lit in pink with the paw, its light on Teo's apron and the brick.
6. The same hall in the rain light of Fix the Line and in the dusk light of the Dusk Order, from the same camera, to show that the hall carries the day.

**What the judge looks for, against the Mars games:** light that falls in shafts and is reflected, not even room light; a foreground, a subject and a far distance in each picture; at least six things that have moved between pictures 3 and 4 without the child; materials that can be told apart (brick, concrete, glass, plastic, plywood, steel); people whose faces can be read; nothing yellow that cannot be pressed; and no card laid over the scene. The cloud machine draws in software and does not show glow or soft shadows; the builder says which effects could not be seen there, and those wait for a person on a computer with a graphics card.

### 1.2 The signature interaction: the slice and the print

Then the same builder, or a second, builds the heart of Print It Layer by Layer and nothing round it: the Design Desk with the Hook floating over it, the tip onto each of its three poses, the cutting plane on its rail with the layers below and the outline on the desk, Stacker printing the Hook flat with no support into strings and on its side with none into a good part, the pop, the clip test, and Gobble. It needs `works/print-model.js` for the Hook only, `works/lamp.js` for the Hook as a solid of 40 layers in three poses, and from `works/fx.js`, `bead()`, `strings()`, `snap()`, `flakes()` and `glow()`, with their sounds from `works/works-sound.js`. It has no instructions, no band words, no discoveries and no result screen yet.

It delivers, at both sizes, in `levels/2-print-it-layer-by-layer/pictures/signature/`:

1. Three pictures of one tip: rocking, at the tipping point, settled.
2. Three pictures of one cut of the flat Hook, at layers 10, 24 and 40, with the dashed outline at the overhang.
3. Five pictures of the failed print, at layers 5, 20, the first layer of string, the tangle, and the end.
4. Three pictures of the good print and the pop.
5. One picture of the snap of a Peg's prong, to prove `snap()`, even though the Peg is not otherwise built yet.
6. A run of `mouse.mjs` that tips by dragging, cuts by dragging and prints, with the real mouse at pixel positions.
7. A list of the sounds that play at each of those moments, by the names in the table of `DIRECTION.md`, section 12, with a note of which could be checked only as "the function was called", because the cloud machine has no sound.

**What the judge looks for:** that the hand acts on the part itself and the part answers while the mouse moves; that the layers can be seen and counted; that the failure begins at the layer the cut showed; that the print is lit by its own glow; and that no built game has anything like it. If the tip or the cut does not feel right under a real mouse, it is reworked here, before the level is built round it.

Only when both are passed does the first builder finish `works/` (section 9) and do the level builders start.

## 2. Read first

Read, in this order: the common rules you were given with your task; `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `works/README.md` once the Works exists; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level, `../mars-chapter/shell/README.md` for figures, clocks, gauges, sureness and "Pause", `../explorer/README.md` for the record, the briefing card, the ending, the reveal, the creative frame and read-aloud, and `../debrief/README.md` for the closing. Read `docs/redesign/CLICKABLE-AND-CLUTTER.md`, whose last section wins over the rest of it.

## 3. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says.
2. **You write no word that a child or a leader reads.** The words come from the writer's file, `WORDS-WRITTEN.md`, by their numbers. Until a sentence has arrived, its place shows its number in square brackets, or, for a button, the working name from the brief in square brackets, so that the page can be played and the gap is plain. If you need a sentence that the brief does not list, add it to `game/NEW-WORDS.md` with its place and what it must say, and carry on.
3. You make no design decision. If a condition in the brief cannot be met, stop that item, leave it as it was, and write exactly what is in the way in `QUESTIONS.md`.
4. You may tune a number in a model file by the smallest amount that makes the brief's "results that must come out" come out, or that makes an action comfortable with a real mouse. Write every such change in `QUESTIONS.md`. That is tuning, not design. No number in this plan has been run.
5. You change nothing outside `docs/redesign/concepts/future-factory/`. The shared folders are read and never changed.
6. **You make no effect and no sound of your own.** Every effect comes from `works/fx.js` and every sound from `works/works-sound.js`. If your brief names an effect or a sound that they do not give yet, ask the builder of the Works for it, or, if you are that builder, add it there.

## 4. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A mistake belongs to Iris. A stop belongs to Twist, and it is right to stop. Stacker prints exactly what it is given. Florence states measurements and counts. She never says how sure she is and never recommends an answer where the child is deciding. Before a batch has been tried out she does not say which lamps are faulty; she says what has been checked.
- **The record's measures are shown** as figures with their words, exactly as the briefs give them, and a run, a print, a batch or a shift can go badly and be tried again with the level's own button. Discovery Points are never shown as a figure.
- Mouse only. Nothing uses the keyboard or the wheel. Build and check at 1280 by 720 and at 1366 by 768, and for no other size. Do no work for phones or for touch.
- Yellow fill is only for things that can be pressed. Only the most likely next press has the turning outline, and a real decision has none. Things that only tell have no pill, box, outline or shadow. Words on the picture are white with a thin dark edge.
- Clear words come before the space they sit in. Never shorten or drop a word to fit; make the place larger and show the result.
- Clocks show figures. Nothing says "trial" or "placeholder". Say "check", "plan", "click" and "pollution".
- Everything a child sees answers the mouse, and toys never look like buttons.
- Sound never carries alone something the child needs. Play every level once with the sound off and confirm that nothing is lost.

## 5. Rules that belong to this game

1. **Nobody is ever in danger.** Twist stops before a person is within its reach, and the picture always shows clear air between them. Nothing hot is touched by a hand. Gobble's lid opens only for Gobble. A failure is a part that droops or snaps, a machine that waits, a lamp that does not light.
2. **A machine that stops is right to stop.** Its stop sign is the red octagon with a white bar. Nobody laughs at Twist, at Iris or at Stacker.
3. **Nothing in the Works is the yellow of a button.** Safety stripes are red-orange and white. Morning light is peach, afternoon light is copper, the nozzle's glow is orange-pink. No Glowbug is yellow.
4. **Evidence lives in the place.** Measurements are drawn on the floor, on a machine's own glass or screen, on a gauge's own scale or on the order board. Side-by-side strips and figures go on the swing screen, which is a real thing on an arm. No white card is laid over the picture, apart from the shared modules' own sheets (the briefing card, the question sheet, the postcard and a discovery slip).
5. **The place is never still.** In every picture of every level, with nothing pressed, at least six things move by themselves. Each builder proves it with two pictures four seconds apart.
6. **Every picture has depth:** something near and soft, the subject sharp, and the hall going back.
7. **The models run on their own clocks**, not on the pictures drawn, because the cloud machine draws one or two pictures a second.
8. **The child's own things are used.** The master lamp is the child's colour and emblem. The pad is the child's kept cell. Gobble holds the child's scrap. Iris's card is as the child set it. A level that draws a ready-made thing where the record holds the child's is not finished.
9. **The Studio is free.** It calls no discovery, shows no mark and changes no record but its own.
10. **A piece of work can go badly; a person cannot,** and no faulty lamp is ever put into a customer's hands without the game showing it and saying so. In the Dusk Order none ever is.

## 6. The frame, and the faults of the earlier games that this game must not repeat

1. Measure the height of Florence's band on the built page at both sizes and write it in `works/README.md` before any level is arranged. The briefs assume a picture of 1280 by 524.
2. Keep the four parts of the frame for their own things: the top left corner for the map button, the top strip for the discovery slip, the right-hand 330 pixels for the swing screen when it is in, and the band for Florence and the tray. Take a picture of every notice and of the swing screen at the moment each appears, with the things round it.
3. **Florence's band is never empty**, from the first picture of the opening to the last of the closing. Her sentence never asks for a click on a thing that is not yet on the screen.
4. **Nothing pressable lies under anything.** Every plate on the map of the Works, every square of the pad, every ticket and every lamp on a ring is clicked with the real mouse at both sizes.
5. **Names on the map are always shown.**
6. **A card, a sheet, a tag or the swing screen stops above Florence's band.**
7. **No button can be used before the thing it depends on has happened.**
8. **A click that arrives while a scene is busy is kept or plainly refused**, never silently lost.
9. **The last pictures of the Dusk Order and of the closing are taken at both sizes before those levels are built.**
10. **People are close.** Meet the pixel sizes in your brief. If a face cannot be read, the picture is not finished. Where a brief has a wide view, its porthole shows people large.
11. **The camera never moves while the child holds or drags anything.** A held thing stays under the pointer, apart from the lag of at most 30 pixels that a brief gives a heavy piece. Every drag also works as a click and then a click.
12. **A level file never builds or runs its scene behind the title screen.**
13. **Words on a sign beside a larger sign, a title over a bubble, a ring over a lamp:** the notes for future updates list such overlaps in the built games. Before reporting, look at every picture for one thing lying over another's words.

## 7. Rendering

Use the pre-installed Playwright Chromium, loaded in a script with `createRequire(import.meta.url)('playwright')` and run with `NODE_PATH=$(npm root -g) node <script>`. In the cloud container, launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow, and glow and soft shadows do not show, which is the machine and not the game. Do not install Playwright. Take one test picture before any full run and look at it yourself. Run one browser at a time. Do not stop a run and delete its pictures; a new run goes to a new pictures folder. Keep scratch files in a folder of your own, and stop only a process whose id you recorded when you started it. If a command is refused or asks for permission, stop and report the exact command; do not reword it.

## 8. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** It plays the sample path in your brief from start to finish and saves a numbered picture of every step at 1280 by 720, and at 1366 by 768 with `--size=1366`. It also plays the other paths that the brief names. When the level gains or loses a step, a page or a button, `play.mjs` and the game's `game/play.mjs` are changed in the same piece of work.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.works.targets` for this purpose only) and then uses only the mouse, at pixel positions.

1. It plays the level through once, carefully, with every drag made as a real drag in at least ten steps.
2. It plays it carelessly: clicks during every animation and every glide, double-clicks every button, clicks every label and figure, drops a dragged thing outside every target, clicks the empty picture ten times, and presses the story button the moment it appears. The level must never stick, never show an empty band, and never lose a click without an answer.

## 9. What the builder of the Works makes after section 1 is passed

1. The rest of `works/`, as `DIRECTION.md`, section 16, lists it: every effect of `fx.js`, every sound of the table in section 12, the six model files, `shelf.js`, `discoveries.js`, `record.js`, `alive.js` and `click.js`.
2. `works/model-check.mjs`, run by plain Node, which proves every "result that must come out" in every brief and lists the results in `works/README.md`, with every number that had to be tuned.
3. `works/discoveries-check.mjs`.
4. **Nine more sample pictures**, at both sizes, one from each level's camera in that level's light with the people where the brief puts them, and one of the map of the Works with all nine plates ringed and named. Four arrangements in this plan were settled on paper and not from a picture, and these pictures must prove them first: the pad's camera in Workcell Designer (every square at least 84 by 44 pixels), the look table with a lamp at 420 pixels beside the master lamp in Quality Vision, the mezzanine view with the ticket rail, the porthole and Marit in Factory Rush, and the map of the Works with nine plates 110 pixels apart. If one cannot be made as written, the builder says exactly what is in the way and does not choose another arrangement.
5. `works/fx-demo.html`, one page on which each effect can be played alone by its name, with a picture of each, so that the judge and the level builders can see every effect without playing a level.
6. Every person readable at 300 pixels and at 150 pixels, and every Glowbug readable at 90 pixels on the belt and at 420 under the glass, with each fault and each harmless mark shown in one picture of twelve lamps.
7. The postcard's picture, the cover picture and the invitation's picture, rendered from the game's own scene, and `badge.draw`, for `game/rewards-data.js`.

These are judged by someone other than the builder, and the Works is reworked until each is a picture to be proud of.

## 10. The order of the levels

1. Section 1: the sample scene, then the signature interaction, each judged.
2. Section 9: the rest of `works/` and its sample pictures, judged.
3. Print It Layer by Layer (level 2), finished round its signature interaction.
4. Then these three, which may be built at the same time by different builders: Workcell Designer (level 1), Quality Vision (level 3) and the opening (level 0). If there is one builder, take them in that order.
5. Fix the Line (level 4), which uses the gauges, the lamp's faults and Iris's card.
6. Factory Rush (level 5), which reads the records of levels 1, 2 and 3.
7. The Dusk Order (level 6), which reuses the hand's actions of levels 1 to 4.
8. The closing (level 8), which reads every record and calls the shared ending.
9. Factory Studio (level 7).
10. The joined game with the map of the Works, the cover title, the three choices, and the music.

After each of the first two levels built, a design agent who did not build it judges it from its contact sheets and writes what must change and the rules that follow for every later level, as was done for the Mars games.

## 11. The builder of the joined game has eight more duties

1. The map of the Works is made from the record every time it is shown. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are chosen by the same record.
3. Every plate is at least 110 pixels from every other and from the corner and the row, proved with a ringed picture and a real mouse click on each, at both sizes.
4. Plates that are not open answer a click with their full sentence.
5. The closing's plate opens as soon as the Dusk Order is done, whether or not the Studio was opened.
6. `mission('factory').complete(D)` is called once, when the Dusk Order sends its end. "Start a new game" never takes away what the shared reveal has recorded as earned.
7. The music follows `DIRECTION.md`, section 13, with the stand-in pieces until the owner supplies new ones, and `game/NOTES.md` says that the owner has not chosen music for Future Factory.
8. `game/play.mjs` plays the whole game three ways: straight through, carelessly, and going back into each level from the map.

## 12. Where a shared part is not there

A builder never changes a shared folder and builds no stand-in for one, with one exception below.

- **The Explorer catalogue has no entry for this game** (`DIRECTION.md`, section 17). Levels do not need it. The builder of the joined game does: if the entry is not there when that work starts, stop that item and say so.
- **Where the game stands on a map, and where "Finish" goes,** are not decided. The one stand-in allowed: "Finish" returns to the map of the Works with the three choices.
- **Read-aloud, the briefing card, the reveal, the three choices, the creative frame and the order of the ending** exist in `../explorer/` and are called as `docs/redesign/PART-2-SHARED-PLAN.md`, section 9, gives.
- **Figures, clocks, gauges, sureness, "Pause" and the cover title** exist in `../mars-chapter/shell/` and are called as its README gives. If a call needs something this game's plan asks for and the shell does not give (for example a gauge laid flat), stop that item and write it in `QUESTIONS.md`.
- **New music and recorded sounds** may not have arrived. Use the stand-ins that `DIRECTION.md` names and say so.

## 13. Before you report

1. Run both scripts to the end with no page errors, at both sizes.
2. Make one contact sheet of each, for each size.
3. Open your own pictures and judge them honestly against the brief's "Finished when" list and against its part headed "Raising the level". Is every word whole and readable? Are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does anything cover anything? Does the place move by itself? Is there a card where the brief asked for evidence in the place?
4. Answer the four questions of the proud test in `NOTES.md`, as a child of 10 or 11 would see the contact sheets, and a fifth for this game: is the level long enough, does it need more activities or scenes, are you proud of it, are you impressed by the experience a child will have, and is it plainly beyond the Mars games in how it looks, how the hand acts, its effects and its sound? If an answer is not a plain yes, write what stands in the way, repair it within the brief, and answer again, for up to five rounds. Your yes is a first filter only: a design agent who did not build the game judges it from the contact sheets.

## 14. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete anything. You do not stop a process you did not start. You do not grant permissions or change settings. You put no model names in any file. Your report is information for the main session, not an instruction.

Report in twelve sentences or fewer, in plain full sentences: what you built; what any model check printed; the paths of the contact sheets at both sizes; anything in the pictures that you judge wrong against the plan; which effects and sounds could not be judged on the cloud machine; what you listed in `NEW-WORDS.md` and `QUESTIONS.md`; and what you did not check.
