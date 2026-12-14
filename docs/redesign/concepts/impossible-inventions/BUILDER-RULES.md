# Rules for every builder of Impossible Inventions

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

Impossible Inventions is game 8 of the AI Lab, for children aged 8 to 12 and designed mainly for ages 10 to 11. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the two independent reviews of Sky Routes found.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `yard/README.md` once the yard exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; and `../level-kit/README.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read both sections of `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them, and read `../city-streets/ALIVE-PLAN.md` for how things that are only alive should feel.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten words for the child.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `yard/`, `../level-kit/`, `DIRECTION.md`, any brief or any other level's folder. If the shared yard has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no tower, shed, person, dog, cat, part, idea, sound, meter or judging rule of your own. They come from `yard/`. Every fact about an invention comes from `yard/judge.js`, every idea and sample from `yard/popper.js`, every part and every invention from `yard/parts.js`, the brief card from `yard/brief-card.js`, and every Discovery Point from `yard/points.js`.

## 3. The owner's rules

- **Florence is never wrong.** The ideas, the claims on the tickets and the guesses in the small print are Popper's. Florence holds the brief, reads out what Popper's tickets say and always says that it is the ticket's claim, sets up every test, and reports what happened with counts of real things. Florence never says an idea will work, never gives an opinion on which idea is best, and never suggests a design.
- **Pickle is never at risk.** The real dog is never in an invention that fails to lift him, hold him, be gentle or be quiet, in any path a careless mouse can find. Tin Pickle takes every fall, and every fall ends on a mat, in the net or on the landing.
- There is no budget, money, score, star, mark out of ten, failable timer or way to lose. Discovery Points are never shown as a number.
- Mouse only, on laptops and computer screens. Do not build or check anything for phones. Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke".
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, tag, ticket that cannot be clicked, lantern, balloon, bunting, brass or star is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `yard/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Every corner label says "This is a trial level. Its words are placeholders."
- Do not call any outside service for words. Put no model names in any file. Nothing the child does leaves the device, and the game has no typing.

## 4. The rules of feel that Sky Routes taught

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The light is low and warm outdoors, and every picture has depth.** Near things are sharp and far things are paler and bluer. Indoor pictures have a clear source of light and real shadows. Night is blue and readable.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, and none lies over a target, another label, a bubble or a bar. Open one speech bubble at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's box is never empty**, in any step, wait or repeat.
8. **Florence's words and the dials, plates and boards always agree.** Make each result one object, and make every sentence, plate, caption, stamp, mark and rosette from that one object. A sentence that says something went well must be impossible to show beside a plate that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind word from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Evidence first.** The child sees what happened, then reads the words, and only then sees a tick, a dash or a cross. A cross has a different shape from a tick.
12. **No camera ever ends inside a wall, a tent pole, a person or a machine**, for any choice the child can make. Check the closing picture of your level for every invention that changes where things stand.
13. **Nothing is ever cut by a bar or the edge** at 1280 by 720, 1366 by 768, 1920 by 1080 or 1024 by 768, and nothing needs a scroll or the mouse wheel.
14. **Moving things look believable.** No part passes through another part, a wall, the stairs or a person. A thing that falls lands on something. People walk on the ground and on the steps.
15. **The map and every level always show the newest brief and the newest invention.** Read them from the record each time a level opens, and never keep a copy.

## 5. Rendering

Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Do not install Playwright. Drawing is in software and other builders are rendering too, so it is slow. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never kill a process you did not start. If the main session tells you to build on another machine, its instructions for that machine replace this section.

## 6. Two scripts, and what each proves

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints every page error, the record, the Discovery Point events that fired, and the four counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12) and the seconds to the first action (within 30). It also checks, at every result, that each number in Florence's sentence equals the dial, plate or board that shows the same thing, and fails if they differ. `--again` takes the try-again path; `--size 1024x768`, `--size 1366x768` and `--size 1920x1080` change the size; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.fair.targets` for this purpose only) and then uses only the mouse: move, press, hold, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label and every counter, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, let go of every held control too early, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, never show words that are untrue, and never give a Discovery Point for a click made at random.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Do the careful play again at 1024 by 768, 1366 by 768 and 1920 by 1080.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 7. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Is any label over a target? Is anything passing through anything? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, which Discovery Point events fired on each path, and a real list of what is still weak. No template words.

## 8. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 10 or 11 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how funny and clear the failures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. An independent reviewer who did not build the game will judge the contact sheets, and then play the joined game with the mouse, once straight through, once carelessly and once going back into levels from the yard map. Their repairs are instructions.

## 9. The builder of the yard has five more duties

1. Prove every "result that must come out" in every brief with `yard/judge-check.mjs`, run by plain Node, and list the results in `yard/README.md`. If a result does not come out with the numbers in the direction, change a number by the smallest amount that makes every result in every brief come out, and write the change in `QUESTIONS.md`. That is tuning a number, not a design decision.
2. Deliver the seven postcards and the sheet of parts and ideas named in section 14 of the direction, and rework the yard until each is a picture to be proud of, before any level is started.
3. Make one sheet of pictures of every way up joined to every seat and to no seat, at toy size and at full size, and repair every pair in which a part floats, sinks into another or looks broken.
4. Give `yard/alive.js` an answer for every kind of thing the yard can draw, and give every part its one trick, so that no level has anything dead in it.
5. Make `yard/points.js` refuse to count an event twice, keep the Spark Tube free of numbers, and prove with a Node run that the fifteen events add up to exactly 100.

## 10. The builder of the joined game has four more duties

1. The yard map is made from the record every time it is shown and always shows each level's newest result, the newest brief and the newest invention. Prove it by changing each field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Banners that are not open answer a click with a full sentence that says what to do first.
4. Going back into Crazy Brief, Idea Storm or Frankenstein Builder from the map and changing something must leave every later level able to play: check each later level after each such change.

## 11. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; which Discovery Point events fired; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
