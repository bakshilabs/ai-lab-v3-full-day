# Rules for every builder of Operation Surprise

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

Operation Surprise is game 9 of the AI Lab for children aged 8 to 12, designed mainly for ages 10 to 11. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the independent reviews of Sky Routes found, together with the owner's answers of 7 December 2026.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `house/README.md` once the house exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; and `../level-kit/README.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read both sections of `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten words for the child.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `house/`, `../level-kit/`, `DIRECTION.md`, any brief or any other level's folder. If the shared house has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no room, person, machine, device card, sensing shape, hat, clue card or sound of your own. They come from `house/`. Every clue card and every count of Nook's clues comes from `house/nook.js`, every Discovery flag from `house/points.js`, and Sensor Vision from `house/vision.js`.
5. Work only in the copy of the repository you were started in, and only inside the folder of Operation Surprise. Five other games are being planned or built beside this one; do not open, copy from or change their folders.

## 3. The owner's rules

- Florence is never wrong, and in this game she is in on the secret. The machine that collects, guesses and blurts is Nook, the house's helper, with the other machines of the house. Nook's guess is correct; Nook is never a villain and is never told off. Florence never guesses about the party, never says how sure anyone is, and never tells Dad anything. No word on the screen says "probability" or shows a percentage.
- There is no budget, coin, star, mark out of ten, score shown as a number, failable timer or way to lose. Things happen at their times on the house clock, but slowness never ends anything.
- Discovery Points are shown only as the bunting of twenty flags, never as a number, and a flag is earned once, exactly as the brief says, never for speed, repeating or clicking the expected thing.
- Mouse only. Sensor Vision is a switch that is clicked on and clicked off; nothing ever needs a button held while another thing is clicked. Clocks show the time in figures. Build and check for laptop and computer screens only: 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768. Do no work for telephones.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke".
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, counter, hat, clue card, bunting flag, candle flame, lantern, balloon or party thing is in that yellow or has the look of a button. Sensing shapes are pale cyan, threads and clue cards are pink. Everything clickable is yellow and looks clickable.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `house/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Every corner label says "This is a trial level. Its words are placeholders."
- Do not call any outside service for words. Put no model names in any file.

## 4. The rules of feel that Sky Routes taught

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished. In the two levels that show many rooms at once, the close-up window is never empty.
2. **The light comes from one side and is warm, and the picture has depth.** No room lit flatly from above, lamps that glow, near things sharp and far things softer. Sensor Vision is a cool wash over a bright picture, never a dimming. Dusk and night are blue and readable, never black.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, and none lies over a target, another label, a bubble or a bar. Open one bubble at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's box is never empty**, in any step, wait or repeat.
8. **Florence's words and the counters always agree.** Make each result one object, and make every sentence, sign, counter, ring and mark from that one object. A sentence that says something went well must be impossible to show beside a counter that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind word from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Evidence first.** The child sees what happened in the house, then reads the count, and only then sees a tick, a dash or a cross.
12. **No camera ever ends inside a wall, a piece of furniture, a person or a machine**, for any choice the child can make. Check the closing picture of your level for every outcome that changes where things stand.
13. **Nothing is ever cut by a bar or the edge** at 1280 by 720, 1366 by 768, 1920 by 1080 or 1024 by 768, and nothing needs a scroll or the mouse wheel.
14. **Nobody walks through anything.** People, machines, pods and marbles keep to floors, doors, tubes and rails. No two people stand in one doorway, nobody passes through a shut door or another person, and nothing moves the wrong way along a tube.
15. **One bubble at a time.** People, Nook and the other machines speak in bubbles above their own heads; only one is open at a time, and each stays long enough to be read twice.
16. **Everything timed follows the clock,** never the number of pictures drawn, so that the level plays the same on a fast computer and in a slow test.

## 5. Rendering

Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Do not install Playwright. Drawing is in software and other builders are rendering too, so it is slow. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never kill a process you did not start.

## 6. Two scripts, and what each proves

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints every page error, the record, and the four counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12) and the seconds to the first action (within 30). It also checks, at every result, that each number in Florence's sentence equals the counter that shows the same thing, and fails if they differ. `--again` takes the try-again path; `--size 1024x768`, `--size 1366x768` and `--size 1920x1080` change the size; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.surprise.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label and every counter, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, and never show words that are untrue.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Do the careful play again at 1024 by 768, at 1366 by 768 and at 1920 by 1080.
7. Switch Sensor Vision on and off at every step of one careful play, and check that nothing a child must click is hidden, moved or dimmed by it.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 7. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Is any label over a target? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. No template words.

## 8. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 8 to 12 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. An independent reviewer who did not build the game will judge the contact sheets, and then play the joined game with the mouse, once straight through, once carelessly and once going back into levels from the house map. Their repairs are instructions.

## 9. The builder of the house has four more duties

1. Prove every "result that must come out" in every brief with `house/nook-check.mjs`, run by plain Node, together with the largest and smallest number of clue cards each level can add, and list the results in `house/README.md`.
2. Deliver the eight postcards named in section 14 of the direction, and rework the house until each is a picture to be proud of, before any level is started.
3. Give `house/alive.js` an answer for every kind of thing the house can draw, so that no level has anything dead in it.
4. Make the house open in each of the five ways the levels need (from inside a room, from above, from the hall floor looking up, from the side, and whole) and show each opening in a postcard.

## 10. The builder of the joined game has four more duties

1. The house map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Gift tags that are not open answer a click with a full sentence that says what to do first.
4. When Nook's hat on the map stands at 12 or more, Florence says so once, in the words the direction's section 7 describes, and never stops the child going on. Prove it with a record that holds 13 clue cards.

## 11. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
