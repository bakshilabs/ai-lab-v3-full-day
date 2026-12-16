# Rules for every builder of Operation Surprise

> **Revised on 14 December 2026** to agree with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after these rules were first written. If the update and these rules are ever found to disagree, the update wins, and you note the place in `QUESTIONS.md`.

Operation Surprise is game 9 of the AI Lab for children aged 8 to 12, designed mainly for ages 10 to 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Words for children are written by the Sonnet 5.5 writer, never by a director's hand in the build and never by a builder. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the independent reviews of Sky Routes found, together with the owner's answers of 7 December 2026.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `WORDS-NEEDED.md` and, once it exists, `WORDS-WRITTEN.md`; `house/README.md` once the house exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; `../level-kit/README.md`; and the README of each shared module you use: `../pressable/`, `../instruct/`, `../discovery/`, `../world/` (the opening and the joined game) and `../debrief/` (the closing). Read the last section of `../../CLICKABLE-AND-CLUTTER.md` and sections 6 and 7 of `../../BACKLOG-4-6-SHARED-PLAN.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read both sections of `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten words for the child.
   - Where the brief names a sentence by number (W1, W2, D1 and so on), the sentence is in `WORDS-WRITTEN.md` in this game's folder, written by the Sonnet 5.5 writer from `WORDS-NEEDED.md`. Use it exactly.
   - If a numbered sentence has not been written yet, or you find you need a sentence that no document gives, you do not write it. List it in `game/NEW-WORDS.md` with its place and what it must say, leave a label's place empty, keep the nearest sentence the brief already gives in Florence's band so that her box is not empty, and carry on.
   - Nothing on any screen, in any corner or on any start or closing screen, says "trial" or "placeholder".
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `house/`, `../level-kit/`, `../pressable/`, `../instruct/`, `../discovery/`, `../world/`, `../debrief/`, `DIRECTION.md`, any brief or any other level's folder. If the shared house has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no room, person, machine, device card, sensing shape, hat, clue card or sound of your own. They come from `house/`. Every clue card and every count of Nook's clues comes from `house/nook.js`, the said slip from `house/said.js`, and Sensor Vision and its button from `house/vision.js`. Build no title, world map, menu, meter, instruction pages or question sheet of your own either: those come from the shared modules named in section 1. Discoveries are awarded only with the shared module's `found()` and the ledger `house/discoveries.js`.
5. Work only in the copy of the repository you were started in, and only inside the folder of Operation Surprise. Five other games are being planned or built beside this one; do not open, copy from or change their folders.

## 3. The owner's rules

- Florence is never wrong, and in this game she is in on the secret. The machine that collects, guesses and blurts is Nook, the house's helper, with the other machines of the house. Nook's guess is correct; Nook is never a villain and is never told off. Florence never guesses about the party, never says how sure anyone is, and never tells Dad anything. No word on the screen says "probability" or shows a percentage.
- There is no budget, coin, star, mark out of ten, score shown as a number, failable timer or way to lose. Things happen at their times on the house clock, but slowness never ends anything.
- The child never sees the word "points" or a number for discoveries. Discoveries are shown only by the shared module: Florence's discovery glass in her band, the slip that says why, and the "My discoveries" book on the house map. A discovery is awarded once, at exactly the moment the brief gives, never for speed, repeating, clicking round the picture or a quiz answer, and nothing in the game waits for one. Call `glass(DISCOVERIES, { slip: 'top' })`, and take a picture at the moment a slip appears to prove that it covers nothing pressable.
- Mouse only. Sensor Vision is a switch that is clicked on and clicked off; nothing ever needs a button held while another thing is clicked. Nothing is typed, and no instruction says "tap" or "swipe". Clocks show the time in figures, and a clock is shown only where the time matters to the child's choice. Build and check for laptop and computer screens only, at 1280 by 720 and 1366 by 768; a larger screen must not break. Do no work for telephones or for touch.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke".
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, counter, hat, clue card, bunting, candle flame, lantern, balloon or party thing is in that yellow or has the look of a button. Sensing shapes are pale cyan, threads and clue cards are pink. Everything clickable is yellow, raised and looks clickable.
- **Only the most likely next press moves.** On every screen exactly one pressable thing has the turning outline, and your brief says which, under "The next press". Every other pressable thing is still. Add no glow, halo, sparkle, pulse, bounce, yellow `drop-shadow` or glowing `box-shadow` of your own to anything.
- **Things that only tell have no pill, box, outline or shadow.** Words on the picture are white with a thin dark edge (`color: #fff; text-shadow: 0 2px 0 rgba(20,28,48,.85), 0 0 3px rgba(20,28,48,.7)`). Cards that must be read are pale paper with a thin pale edge and dark words. There is no top bar and no pill; the level's name shows as plain white words for about three seconds and fades.
- **No menu.** The top left corner holds one round map button made with `cornerButton()` from `../pressable/pressable.js`, and nothing else.
- **A notice never covers a pressable thing.** That holds for a device card, a clue card, the discovery slip, the said slip, a bubble and a result sentence.
- **Instructions are pages.** Build each run in your brief with `pages()` from `../instruct/instruct.js`: "Next" and "Back", "Show me" on every page that asks the child to try, the run's `seen` name so that "Skip the instructions" shows on a return, and `hold()` wherever the brief says a sentence is held. Florence's words never change on a timer. A pointing ring rings its target and stays on the screen at both sizes.
- **Every step has an address.** Honour every `?at=` name in your brief, including the names of the instruction pages, so that one step can be pictured alone.
- **Review and recovery.** Build what your brief lists under "Review and recovery": earlier tries on show, the way back, and "Start again" where the child sets several things before a test.
- **"Pause"** stands in the two places your brief names, and nowhere else. While paused, nothing moves by the clock, nothing can be changed and everything can be read.
- **Florence's three questions** use `question()` from `../debrief/debrief.js` unchanged, on the shared one-sheet layout. There is no "Try again" and no button of your own on a question screen.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `house/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Do not call any outside service for words. Put no model names in any file.
- A level's own scene never starts behind the title or the world map (direction, section 6).

## 4. The rules of feel that Sky Routes taught

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished. In the two levels that show many rooms at once, the close-up window is never empty.
2. **The light comes from one side and is warm, and the picture has depth.** No room lit flatly from above, lamps that glow, near things sharp and far things softer. Sensor Vision is a cool wash over a bright picture, never a dimming. Dusk and night are blue and readable, never black.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, and none lies over a target, another label, a bubble or a bar. Open one bubble at a time. Close an old note when the child's press begins a new step, never on a timer.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's box is never empty**, in any step, wait or repeat.
8. **Florence's words and the counters always agree.** Make each result one object, and make every sentence, sign, counter, ring and mark from that one object. A sentence that says something went well must be impossible to show beside a counter that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind word from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Evidence first.** The child sees what happened in the house, then reads the count, and only then sees a tick, a dash or a cross.
12. **No camera ever ends inside a wall, a piece of furniture, a person or a machine**, for any choice the child can make. Check the closing picture of your level for every outcome that changes where things stand.
13. **Nothing is ever cut by a bar or the edge** at 1280 by 720 or 1366 by 768, and nothing needs a scroll or the mouse wheel.
14. **Nobody walks through anything.** People, machines, pods and marbles keep to floors, doors, tubes and rails. No two people stand in one doorway, nobody passes through a shut door or another person, and nothing moves the wrong way along a tube.
15. **One bubble at a time, and the lines are kept.** People, Nook and the other machines speak in bubbles above their own heads; only one is open at a time, and each stays long enough to be read twice. When a scene of two or more bubbles has played, its lines stay on the said slip until the child's next press. A bubble that offers a choice stays open until the child chooses.
16. **Everything timed follows the clock,** never the number of pictures drawn, so that the level plays the same on a fast computer and in a slow test.

## 5. Rendering and running scripts

The main session tells you where you work. Games 7 to 12 are built on the owner's MacBook, in the separate folder the main session names, and scripts there are run by full path with `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules`, which makes the browser use the Mac's own graphics. Do not install Playwright. The Mac's own safety check decides each command. If it refuses one of your commands, stop, do not reword the command, and report the exact command; the main session runs it for you. The Mac takes four tool calls at a time, shared by every builder, so a "too many concurrent device tool calls" message is a queue and not a refusal: pause and try again.

If you are told to work in the cloud copy instead, use the pre-installed Playwright Chromium launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Drawing there is one or two pictures a second, so take single pictures of single page loads with `?at=`, one browser at a time, and leave whole plays to the main session.

In both places: take one test picture before any full run; never run two renders of your own at once; work out every timing from the clock and never from the number of pictures drawn; use the port the direction gives you; never kill a process you did not start; and never stop a run and delete its half-made pictures. A new run goes to a new pictures folder. Check every module with `node --input-type=module --check < file`.

## 6. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** Write it with the level and keep it up with the level: whenever the level gains or loses a step, an instruction page, a held sentence or a button, change `play.mjs` in the same piece of work, and tell the builder of the joined game so that `game/play.mjs` changes too. In games 4 to 6 the play scripts fell behind the build, and every whole play stopped until they were repaired. The script presses "Next" through every instruction page on its first play, uses "Show me" on one `tryIt` page and does the action itself on the others, and plays the level a second time to prove that "Skip the instructions" shows and works. It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints every page error, the record, and the four counts: presses that only move the story on (at most 6, not counting "Next" and "Back" inside pages and holds), the number of "Next" presses in pages and holds (what your brief gives), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12) and the seconds to the first action (within 30). It also checks, at every result, that each number in Florence's sentence equals the counter that shows the same thing, and fails if they differ. `--again` takes the try-again path; `--size 1366x768` changes the size; `--at <name>` saves a single picture of one step for checking, and `--at all` saves one of every name in the brief.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.surprise.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label and every counter, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, and never show words that are untrue.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Do the careful play again at 1366 by 768.
7. Switch Sensor Vision on and off at every step of one careful play, and check that nothing a child must click is hidden, moved or dimmed by it.
8. On every instruction page, click the picture ten times and check that nothing in the level answers except the round map button and, on a `tryIt` page, the practice thing. Press "Back" from every page and check that the picture shows that page's own moment again.
9. In a level with "Pause", press it at five different moments, click everything while it is paused, and check that nothing changed.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 7. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does anything that only tells have a pill, a box or an outline? Does more than one thing move while it waits? Is any label or notice over a target? Does any screen show the word "points", "trial" or "placeholder", or a number for discoveries? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. For each scene that moves, take three pictures (its start, its middle and its end) and go through the list V1 to V7 in section 6.4 of `../../BACKLOG-4-6-SHARED-PLAN.md`, marking each as seen right, seen wrong or not shown.
6. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. No template words.

## 8. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 8 to 12 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. A design agent that did not build the game judges the proud test from the game's pictures and writes `game/PROUD-PLAN.md`, which a builder then carries out. An independent reviewer will also judge the contact sheets, and then play the joined game with the mouse, once straight through, once carelessly and once going back into levels from the house map. Their repairs are instructions.

## 9. The builder of the house has six more duties

1. Prove every "result that must come out" in every brief with `house/nook-check.mjs`, run by plain Node, together with the largest and smallest number of clue cards each level can add, and list the results in `house/README.md`.
2. Deliver the eight postcards named in section 14 of the direction, and rework the house until each is a picture to be proud of, before any level is started.
3. Give `house/alive.js` an answer for every kind of thing the house can draw, so that no level has anything dead in it.
4. Make the house open in each of the five ways the levels need (from inside a room, from above, from the hall floor looking up, from the side, and whole) and show each opening in a postcard.

5. Write the ledger `house/discoveries.js` in the form the discovery module's README gives, with the fifteen events named in the five mini-games' briefs, their kinds, and the writer's sentences D1 to D15 and D1c to D15c from `WORDS-WRITTEN.md`; the module must load it without a warning. Build no meter.
6. Build the said slip (`house/said.js`) and the Sensor Vision button in its place at the bottom left of the picture, and show both in a postcard with a discovery slip at the top, to prove that none of the three covers another or anything pressable.

## 10. The builder of the joined game has nine more duties

1. The house map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Gift tags that are not open answer a click with a full sentence that says what to do first.
4. When Nook's hat on the map stands at 12 or more, Florence says so once, in the words the direction's section 7 describes, and never stops the child going on. Prove it with a record that holds 13 clue cards.
5. The game page starts with nothing but the opening on a new game, and the opening shows the title. A child who comes back lands on the house map. The opening's scene, sounds and clocks do not start behind the title or the world map; prove it with a picture of the title and a check that `window.surprise.step` has not moved.
6. The corners and the row are as section 7 of the direction says: the round map button inside a level, the round globe button on the house map, and at the top right "My discoveries", "Start a new game" and the music button. There is no menu, no drop-down list and no "AI Lab start page" button.
7. Set up the discovery module once with `discoveries()`, call `refresh()` each time the house map is shown and `reset()` from "Start a new game", beside `forget()` of the instruction module.
8. The closing's last button goes to the world map screen with `?from=surprise`, and the game then shows there as finished.
9. Write `game/play.mjs` with the game and keep it up with every level: it plays the whole game from the title to the world map, once straight through and once going back into two levels from the house map. Run the release check of section 7 of `../../BACKLOG-4-6-SHARED-PLAN.md` (routes A to J) before you report.

## 11. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
