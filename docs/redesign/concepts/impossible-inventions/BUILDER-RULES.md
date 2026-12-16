# Rules for every builder of Impossible Inventions

> **Revised on 14 December 2026** to agree with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after these rules were first written. The changes are written into the rules below. If the update and these rules ever disagree, the update wins, and you note the place in `QUESTIONS.md`.

Impossible Inventions is game 8 of the AI Lab, for children aged 8 to 12 and designed mainly for ages 10 to 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the reviews of Sky Routes and the playtest of games 4 to 6 found.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order:

1. `docs/redesign/GAMES-7-12-UPDATE.md`.
2. `DIRECTION.md`, and your own `levels/<your level>/BRIEF.md`.
3. `WORDS-WRITTEN.md` in this folder, if it exists. It holds the writer's sentences for the places listed in `WORDS-NEEDED.md`, and it wins over a brief where the two differ.
4. `yard/README.md`, once the yard exists.
5. The README files of the shared modules you will call: `../pressable/README.md` and `../pressable/REVISION-BRIEF.md` (the turning outline, the round map button, `showTitle()`), `../instruct/README.md` (instruction pages), `../discovery/README.md` (discoveries), and, for the opening, `../world/README.md`, and, for the closing, `../debrief/README.md`.
6. The last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`, and section 6 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` (the short rules I1 to I9, D1 to D8, F1 to F5 and V1 to V7).
7. The checklist at the end of `../../LESSONS-dynamic-and-linear.md`, and `../level-kit/README.md`.

For how a level with its own steps is put together, look at one level of Robot Farm after its revision of December 2026, and at `../robot-farm/game/BACKLOG-PLAN.md` for how a plan like this one was carried out. Read both sections of `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them, and read `../city-streets/ALIVE-PLAN.md` for how things that are only alive should feel.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief or `WORDS-WRITTEN.md` gives it.
2. **You never write, reword or shorten a sentence that a child reads.** Where you need a sentence that neither the brief nor `WORDS-WRITTEN.md` gives, list it in `NEW-WORDS.md` in the game's `game` folder (the place, what the sentence must say, and how long it may be), leave the place empty or keep the old words, and carry on. The project's writer of children's words writes it. The writer's house rules are `tools/text/prompt.md`.
3. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
4. Do not edit `yard/`, `DIRECTION.md`, any brief, any other level's folder, or any shared folder: `../level-kit/`, `../pressable/`, `../instruct/`, `../discovery/`, `../world/`, `../debrief/` and `../city-streets/journey/`. If a shared file has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
5. Build no tower, shed, person, dog, cat, part, idea, sound or judging rule of your own. They come from `yard/`. Every fact about an invention comes from `yard/judge.js`, every idea and sample from `yard/popper.js`, every part and every invention from `yard/parts.js`, and the brief card from `yard/brief-card.js`.
6. **Build no meter, title screen, world map, menu, instruction pages or question panel of your own.** Discoveries come from `../discovery/` with the ledger `yard/discoveries.js`. The title screen, the world map and the arrival come from `../world/`. Instruction pages and held sentences come from `../instruct/`. The Mission Debrief's board and Florence's questions come from `../debrief/`. The round map button, the level's title and the turning outline come from `../pressable/`.

## 3. The owner's rules

- **Florence is never wrong.** The ideas, the claims on the tickets and the guesses in the small print are Popper's. Florence holds the brief, reads out what Popper's tickets say and always says that it is the ticket's claim, sets up every test, and reports what happened with counts of real things. Florence never says an idea will work, never gives an opinion on which idea is best, and never suggests a design.
- **Pickle is never at risk.** The real dog is never in an invention that fails to lift him, hold him, be gentle or be quiet, in any path a careless mouse can find. Tin Pickle takes every fall, and every fall ends on a mat, in the net or on the landing.
- There is no budget, money, score, star, mark out of ten, failable timer or way to lose.
- **The child never sees "points" or a number for discoveries.** The child sees "discoveries", in "Florence's discovery glass" and the "My discoveries" book. The counting stays in code.
- **Nothing says "trial" or "placeholder".** No corner label, start screen, closing screen or note carries those words.
- **Mouse only, on laptops and computer screens.** Build and check at 1280 by 720 and 1366 by 768. Do not build or check anything for phones or for touch. Nothing needs the keyboard, the mouse wheel or a held mouse button. Any clock shows the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke".
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, tag, ticket that cannot be clicked, lantern, balloon, bunting, brass or star is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable.
- **Only the most likely next press has the turning outline.** Your brief names it at every step. Every other pressable thing is still. Nothing has a yellow glow, a breathing halo or sparkles, and you add none.
- **A label that only tells has no pill, box, outline, shadow or fill.** Words on the picture are white with a thin dark edge. There is no bar at the top: the level's title shows for three seconds and fades.
- **No menu.** The corner of a level holds one round map button and nothing else.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `yard/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Do not call any outside service for words. Put no model names in any file. Nothing the child does leaves the device, and the game has no typing. No name is ever asked.

## 4. The rules of feel

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The light is low and warm outdoors, and every picture has depth.** Near things are sharp and far things are paler and bluer. Indoor pictures have a clear source of light and real shadows. Night is blue and readable.
3. **The camera never moves while the child drags anything**, and a dragged thing stays exactly under the pointer. Every drag also works as a click and then a click. Nothing is worked by holding the mouse button down.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, and none lies over a target, another label, a bubble or the round map button. Open one speech bubble at a time. Close an old note when a new step begins.
5. **A notice never covers something that can be pressed.** The discovery slip rises on the side your brief gives (`glass(DISCOVERIES, { slip })`). Take a picture at the moment each slip appears, and at the moment each card or bubble opens, and check it.
6. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
7. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
8. **Florence's box is never empty**, in any step, wait or repeat, except while one of her questions is open in the closing.
9. **No words that the child needs are replaced by a timer.** Instructions are pages made with `pages()`, with "Next" and "Back". A sentence that must be read is held with `hold()` until the child presses "Next". A sentence that asks for an action stays until the action. A page that asks the child to try something is a `tryIt` page with "Show me". Your brief lists every page and every held sentence; where it lists none for a place and you find words followed by a fixed wait and then by new words, make the place a `hold()` and write it in `NOTES.md`.
10. **Florence's words and the dials, plates and boards always agree.** Make each result one object, and make every sentence, plate, caption, stamp, mark and rosette from that one object. A sentence that says something went well must be impossible to show beside a plate that says it did not.
11. **A click on the middle of a thing chooses that thing**, and a click that misses gets the soft note and a kind sentence from Florence that says what to click, not silence.
12. **The first result is recorded when the first test ends**, once, and is never replaced.
13. **Evidence first.** The child sees what happened, then reads the words, and only then sees a tick, a dash or a cross. A cross has a different shape from a tick.
14. **No camera ever ends inside a wall, a tent pole, a person or a machine**, for any choice the child can make. Check the closing picture of your level for every invention that changes where things stand.
15. **Nothing is ever cut by the band or the edge** at 1280 by 720 or 1366 by 768, and nothing needs a scroll. A pointing ring from `point()` rings its target and stays wholly on the screen at both sizes.
16. **Moving things look believable.** No part passes through another part, a wall, the stairs or a person. A thing that falls lands on something. People walk on the ground and on the steps. Faces sit on the front of the head and do not flicker. Nothing hovers. A turn takes the short way round (`near()` and `turnTo()` in `../world/path.js`). These are the rules V1 to V7 of the shared plan.
17. **The map and every level always show the newest brief and the newest invention.** Read them from the record each time a level opens, and never keep a copy.
18. **Review and recovery.** In your level the child can look again at earlier tries and can go back and change a choice, as your brief's section on this says. Going back never removes a mark, a discovery or a finished level.
19. **A level file starts nothing behind another screen.** The opening starts no yard scene, sound or step behind the title screen or the world map. No level starts its steps before its page is shown.

## 5. Rendering and checking code

Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Do not install Playwright. Drawing in the cloud is in software, at one or two pictures a second, and other builders are rendering too. So in the cloud you take single pictures of single page loads, using the `?at=` address of the step you want, with one browser at a time, and you work out every timing from the clock and never from the number of pictures drawn. Whole plays are run by the main session on the owner's MacBook; you hand over the exact command. Use the port the direction gives you. Never kill a process you did not start. Never stop a run and delete its half-made pictures: a new run goes to a new pictures folder. If the main session tells you to build on another machine, its instructions for that machine replace this section.

Check every module you write with `node --input-type=module --check < file`. A plain `--check` misses a name declared twice in a module, and that hid two faults in Wildlife Detective.

## 6. Two scripts, and what each proves

**The play scripts are part of the level.** Write `play.mjs` and `mouse.mjs` with the level and keep them up with it: when the level gains or loses a step, a page, a button or a discovery, change both scripts, and tell the builder of the joined game so that `game/play.mjs` changes in the same piece of work. In games 4 to 6 the play scripts fell behind the build, and every whole play stopped until they were repaired. A level whose scripts no longer play it to the end is not finished.

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into a new pictures folder, and prints every page error, the record, the discoveries that were awarded (from `window.discovery`), the time at every step, and the counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the presses on instruction pages and held sentences (`pagePresses`), the longest wait in seconds (at most 12) and the seconds to the first press (within 5). It presses the instruction module's buttons by `[data-instruct="next"]`, `[data-instruct="back"]`, `[data-instruct="showme"]` and `[data-instruct="skip"]`. It also checks:

- at every result, that each number in Florence's sentence equals the dial, plate or board that shows the same thing;
- on every instruction page and every held sentence, that the words in the band have not changed after 30 seconds without touching the mouse;
- at every step, that exactly one thing carries `data-press="next"`, or none where the brief says the child is choosing among equals;
- that no discovery slip, bubble or card lies over anything pressable at the moment it appears;
- that no word on the page is "points", "score", "trial" or "placeholder".

`--again` takes the try-again path; `--return` plays the level a second time and checks that the first page offers "Skip the instructions" and that no discovery is awarded twice; `--size 1366x768` and `--size 1920x1080` change the size; `--at <name>` saves the single picture of one step.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.fair.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label and every counter, press "Back" on every instruction page, click the picture while pages are showing, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, never show words that are untrue, and never award a discovery for a click made at random.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Do the careful play again at 1366 by 768.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 7. Before you report

1. Run both scripts to the end with no page errors, or hand the main session the exact commands for the runs that are too slow in the cloud.
2. Make one contact sheet of each, `pictures/<run>/sheet.jpg`. Contact sheets are looked at before full-size pictures.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Has anything that only tells a pill, a box or an outline? Does more than one thing have the turning outline? Is any label or notice over a target? Is anything passing through anything? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the counts as numbers, the time the level takes, which discoveries were awarded on each path, every place where words and a timed wait became a page or a held sentence, and a real list of what is still weak. No template words.
6. Make sure every sentence you needed and did not have is in `game/NEW-WORDS.md`.

## 8. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 10 or 11 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how funny and clear the failures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

**Your yes is a first filter only.** A design agent who did not build the game judges the proud test from the contact sheets and writes a plan of improvements (`game/PROUD-PLAN.md`), and a reviewer then plays the joined game with the mouse, once straight through, once carelessly and once going back into levels from the yard map. Their repairs are instructions.

## 9. The builder of the yard has six more duties

1. Prove every "result that must come out" in every brief with `yard/judge-check.mjs`, run by plain Node, and list the results in `yard/README.md`. If a result does not come out with the numbers in the direction, change a number by the smallest amount that makes every result in every brief come out, and write the change in `QUESTIONS.md`. That is tuning a number, not a design decision.
2. Deliver the seven postcards and the sheet of parts and ideas named in section 14 of the direction, and rework the yard until each is a picture to be proud of, before any level is started.
3. Make one sheet of pictures of every way up joined to every seat and to no seat, at toy size and at full size, and repair every pair in which a part floats, sinks into another or looks broken.
4. Give `yard/alive.js` an answer for every kind of thing the yard can draw, and give every part its one trick, so that no level has anything dead in it.
5. Write `yard/discoveries.js`, the ledger for the shared discovery module, from the fifteen events in the five briefs and the fact card in the closing's brief. The `why` and `clue` sentences and the card's title come from `WORDS-WRITTEN.md`; until they are written, each is an empty string and is listed in `game/NEW-WORDS.md`. Prove with a Node run that the ledger keeps the module's rules: fifteen events, three for each of the levels 1 to 5, no id used twice, and the weights adding up to exactly 100.
6. Write `yard/click.js`, the one file that marks what can be pressed and chooses the one next press for every level, with the rule for instruction pages that `../instruct/README.md` gives ("What each game must add"). No level marks pressable things in its own way.

## 10. The builder of the joined game has eight more duties

1. The yard map is made from the record every time it is shown and always shows each level's newest result, the newest brief and the newest invention. Prove it by changing each field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Banners that are not open answer a click with a full sentence that says what to do first. The banner of the first level not yet played is the one next press.
4. Going back into Crazy Brief, Idea Storm or Frankenstein Builder from the map and changing something must leave every later level able to play: check each later level after each such change.
5. **The corner and the row.** The yard map has the round globe button at the top left, which goes to the world map screen, and the row "My discoveries", "Start a new game" and the music button at the top right, as section 7 of the direction says. A level has the round map button. Nothing else is in a corner, and there is no menu.
6. **Discoveries.** Set the module up once with `discoveries()`, call `refresh()` each time the map is shown, and call `reset()` from "Start a new game". Write `game/discoveries-check.mjs`, which plays each level's shortest path to each of its three discoveries and confirms that `found()` gave true once and false after.
7. **The beginning and the end.** A new game shows the opening's title screen; a game part-way through opens on the yard map. The closing's last press goes to the world map screen. The opening's scene must not run behind the title screen.
8. **`game/play.mjs` and the release check.** Keep `game/play.mjs` up with every level. Before the game is offered for release, run (or hand to the main session) the routes A to J of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`, and the closing's `quiz-check.mjs --one-sheet` for every state of every question.

## 11. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. You do not start other agents. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the counts and the time the level takes; which discoveries were awarded on each path; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md` and in `game/NEW-WORDS.md`; what you did not check; and the paths of the contact sheets.
