# Rules for every builder of Rocket Base

> **Revised on 14 December 2026** so that it agrees with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after these rules were first written. If a rule here still disagrees with the update, the update wins, and you note the place in `QUESTIONS.md`.

Rocket Base is game 12 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the two independent reviews of Sky Routes found.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `base/README.md` once the base exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level, `../world/README.md` for the opening, the closing and the joined game, and `../debrief/README.md` for the closing. Read the last section of `../../CLICKABLE-AND-CLUTTER.md` and section 6 of `../../BACKLOG-4-6-SHARED-PLAN.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read both sections of `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them, and `../city-streets/ALIVE-PLAN.md`, sections 2 and 4, for how a thing that is only alive must differ from a button.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief or the writer's file gives it. Do not invent, reword or shorten words for the child. Words for children are written by the project's writer and never by a builder. Where you need a sentence that the brief does not give, or the brief says a sentence is needed from the writer and it has not arrived, list it in `NEW-WORDS.md` in the game's `game` folder with its place and what it must say, leave the place empty or keep the old words, and carry on.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `base/`, `../level-kit/`, `../pressable/`, `../world/`, `../instruct/`, `../discovery/`, `../debrief/`, `DIRECTION.md`, any brief or any other level's folder. If the shared base has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no rocket, building, person, dummy, animal, machine, gauge, sound or model of your own. They come from `base/`. Every outcome of a test comes from the model files in `base/`. Every discovery is one of the fifteen in `base/discoveries.js` and is made with the shared module's `found()`; you build no meter, slip, book or card of your own. The title, the world map and the arrival come from `../world/`, instruction pages and held sentences from `../instruct/`, the Mission Debrief and the questions from `../debrief/`, and the corner button and the turning outline from `../pressable/`.

## 3. The owner's rules

- **Florence is never wrong.** The owner has settled this. A mistake, a narrow view or a gap belongs to a sensor, to Tick or to Compass. Florence reports what the instruments show, lays evidence side by side and says plainly what is not yet known. She never guesses, never recommends Go, Wait or No-Go, and never says how sure she is.
- There is no budget, score, star, mark out of ten, failable timer or way to lose. The child never sees or hears "points", a number, a fraction or a total for discoveries. What the child sees is discoveries, in Florence's discovery glass and in the "My discoveries" book.
- **No clock can run out.** Every countdown is stopped by the story before the child is asked to decide, exactly where the brief says. Whenever a clock is moving, the small "Pause" button stands at the left end of Florence's band, as section 12 of the direction says.
- Mouse only, on laptop and computer screens of 1280 by 720 and 1366 by 768. Do not build, test or adjust anything for phones or for touch. No instruction says "swipe" or "tap the screen". Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution". Never show or say "smoke": what comes from Kestrel's engines is flame and white steam.
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, tag, warning, hazard stripe, flame, lamp, flag or sunrise is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable. A button that cannot be used yet is grey and flat.
- **Only the most likely next press has the turning outline**, and your brief names it for each step. Every other pressable thing is still. No glow, halo or sparkles anywhere. A thing that only tells has no pill, box, outline or shadow, and words on the picture are white with a thin dark edge.
- **No menu.** A level's corner holds the one round map button and nothing else stands at the top of the screen.
- **Instructions are pages** that the child turns with "Next" and "Back". No sentence that a child needs is replaced by a timer. A page that asks the child to try something offers "Show me". A sentence that must be read is held until "Next". A child who comes back is offered "Skip the instructions".
- **A notice never covers a pressable thing.** Take a picture of every slip, bubble, card and strip at the moment it appears.
- **Review and recovery.** The child can look again at earlier tries and can go back and change a choice, and going back never takes anything away.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `base/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Nothing on any screen says "trial" or "placeholder": no corner label, start screen or closing screen carries such a note.
- Do not call any outside service for words. Put no model names in any file.

## 4. Rules that belong to this game

1. **Nothing explodes and nobody is hurt or in danger.** A failed test is a part that hangs loose, a needle outside its band, a simulation that stops, a drill that freezes, two dummies whose heads flop. There is no fireball, no debris flying at the camera, no red wash over the picture, no scream and no siren.
2. **Loud things are gentle.** The engine's sound swells over one second and is never sudden. Nothing flashes faster than twice a second, and no picture goes from dark to white in one step.
3. **A warning is always three things together:** the turning red-orange beacon, the triangle with the exclamation mark beside the thing that is unusual, and the two-note chime. It is never shown by colour alone and never in yellow.
4. **A gauge always has a needle, a figure and the hatched band labelled "usual".** A reading outside the band can be told with the colours taken away.
5. **Size is shown by people.** In every outdoor picture, keep at least one person near the camera and the very large thing behind them, as the brief places them. Never crop the picture so that the big thing has nothing beside it.
6. **Night and dim scenes are blue and readable.** Take a picture of the darkest moment of your level and check that every label, every face and the ground can be made out.
7. **Machines move believably.** The crawler moves slowly and stays on its track; the lift rises without passing through the rocket; the capsule leaves the tower along a clean arc; parachutes open before the splash; no wire, pipe or brace passes through a person.

## 5. The rules of feel that Sky Routes taught

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The picture has depth.** Near things are sharp, far things are paler and bluer, and there is always a horizon outdoors.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, and none lies over a target, another label, a bubble or a bar. Open one bubble and one card at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's box is never empty**, in any step, wait, cut or repeat.
8. **Florence's words and the counters always agree.** Make each result one object, and make every sentence, strip, board, ring and mark from that one object. Use the writer's whole sentence for each case; never drop a number into a gap in a sentence that then reads oddly, and never write a missing case yourself.
9. **A click on the middle of a thing chooses that thing**, and a click or a drop that misses gets a kind word from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Evidence first.** The child sees what happened to the rocket, then reads the count, and only then sees a tick, a dash or a cross.
12. **No camera ever ends inside a wall, a person, a machine or the rocket**, for any choice the child can make.
13. **Nothing is ever cut by the band or the edge** at 1280 by 720 or 1366 by 768, and nothing needs a scroll or the mouse wheel.
14. **Nothing of a level runs before it is shown.** A level file does not start its scene behind the title screen, the world map or another level.

## 6. Rendering

Use the pre-installed Playwright Chromium. In the cloud container launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow. If the main session tells you to build on the owner's MacBook, follow its instructions for that machine instead. Do not install Playwright. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never kill a process you did not start. In the cloud, drawing is one or two pictures a second, so take single pictures of single page loads with `?at=`, one browser at a time; whole plays are run by the main session on the owner's MacBook. Do not stop a run and delete its pictures: a new run goes to a new pictures folder. Check every module file with `node --input-type=module --check < file`, because a plain `--check` misses a name declared twice in a module.

## 7. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** You write it with the level and keep it up with the level: when the level gains or loses a step, a page or a button, `play.mjs` and the game's `game/play.mjs` are changed in the same piece of work. A level whose play script does not run to the end is not finished. It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints every page error, the record, the discoveries that were made (from `window.discovery`), and the counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12), the seconds to the first action (within 30) and the number of "Next" presses on pages and held sentences (what your brief says). It presses the instruction module's buttons by `[data-instruct="next"]`, `[data-instruct="last"]`, `[data-instruct="back"]`, `[data-instruct="skip"]` and `[data-instruct="showme"]`. On every instruction page and every held sentence it waits 30 seconds without touching the mouse and confirms that the words in the band have not changed, which proves that nothing moves on by itself. It takes a picture of each discovery's slip at the moment it appears and confirms that the slip covers nothing pressable. It also checks, at every result, that each number in Florence's sentence equals the counter that shows the same thing, and fails if they differ. It runs every other path your brief names (`--again` and any others); `--size` takes `1366x768`; `--at` saves single pictures for checking, and every name in your brief's list must open.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.base.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation and every cut, double-click every button, click every label and every counter, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, never make a discovery twice, and never show words that are untrue.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Do the careful play again at 1366 by 768.
7. Come back to the level a second time, press "Skip the instructions", and check that play starts at once.
8. On the page that asks the child to try something, press "Show me" without doing the thing, and check that "Next" then appears.
9. Where your level has "Pause", press it in the middle of a burn, a flight, a drill or a count, wait ten seconds, check that nothing moved, and carry on.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 8. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does more than one thing have the turning outline, or does anything glow? Does any label that only tells have a pill, a box or an outline? Is any label, slip, bubble or card over a target? Does every pointing ring ring its target and stay on the screen at both sizes? Is the darkest picture readable? Does any picture say "trial", "placeholder" or "points", or show a figure for discoveries? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the counts as numbers, every place where words wait for "Next" and what kind of place it is (a page, a page to try, a held sentence), and a real list of what is still weak. No template words.

## 9. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 10 or 11 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how grand and how clear the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or number. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. A design agent who did not build the game judges the proud test from the contact sheets and writes the plan of repairs (`PROUD-PLAN.md` in the game's `game` folder), and an independent reviewer then plays the joined game with the mouse, once straight through, once carelessly and once going back into levels from the base map. Their repairs are instructions. The main session looks at the contact sheets before anything is accepted, and the game is released only after it passes the release check of section 7 of `../../BACKLOG-4-6-SHARED-PLAN.md` (routes A to J).

## 10. The builder of the base has five more duties

1. Prove every "result that must come out" in every brief with `base/model-check.mjs`, run by plain Node, and list the results in `base/README.md`.
2. Deliver the eight postcards named in section 14 of the direction, and rework the base until each is a picture to be proud of, before any level is started. Kestrel in the hall door, the engine at dusk, the capsule on the tower in evening light and the rocket through the window before dawn are the four that matter most.
3. Give `base/alive.js` an answer for every kind of thing the base can draw, so that no level has anything dead in it.
4. Make `base/evidence.js` the only place where the Evidence Wall's sentences are decided, and prove with a plain Node script that every sentence reads as a whole, true sentence for the ready-made record, for a record with every test left unfinished, and for a record in which the fail-safe stopped the count.
5. Write the ledger `base/discoveries.js` exactly as section 9 of the direction lists it, in the form of `../discovery/README.md`, with the writer's `why` and `clue` sentences, and write `base/discoveries-check.mjs`. Write `base/click.js`, which marks what can be pressed, chooses the one next press for the turning outline and carries the instruction module's `instructOff` rule, so that no level builds its own.

## 11. The builder of the joined game has eight more duties

1. The base map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after, including Kestrel in the hall, on the pad and flown.
2. Florence's words on the map are made from the same record as the picture.
3. Signboards that are not open answer a click with a full sentence that says what to do first.
4. Florence's discovery glass on the map and in every level shows the same rim for the same device, has no figure, and makes each discovery once only across going back into levels. The game page sets the module up with `discoveries()`, calls `disc.refresh()` each time the map is shown, and adds "My discoveries" as the first button of the row at the top right.
5. A new game begins with the title screen and the world map from `../world/`, and the level's own scene does not start behind them. A child who comes back part-way through lands on the base map.
6. The base map's corner holds the round globe button to the world map, and its row at the top right holds "My discoveries", "Start a new game" and the music button, in that order, and nothing else. There is no menu and no "AI Lab start page" button. "Start a new game" clears the record, calls `disc.reset()` and calls the instruction module's `forget()`.
7. After the closing, "Finish" goes to the world map screen with `?from=rock`.
8. `game/play.mjs` plays the whole game from the title screen to the return to the world map and is kept up with every level's steps. `game/quiz-check.mjs --one-sheet` runs the shared one-sheet check on every form of every question.

## 12. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the counts; what the mouse script found; what you listed in `NEW-WORDS.md`; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
