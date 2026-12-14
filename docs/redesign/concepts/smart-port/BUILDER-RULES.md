# Rules for every builder of Smart Port

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

Smart Port is game 10 of the AI Lab for children aged 8 to 12. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the independent reviews of Sky Routes found.

Look and feel are part of the first build, not a later upgrade. A port can easily come out grey and flat. This one must come out as a bright toy box beside a living sea.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `port/README.md` once the port exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; and `../level-kit/README.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read both sections of `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them, and sections 1 and 2 of `../city-streets/ALIVE-PLAN.md`, so that you know how a toy differs from a button.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten words for the child.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `port/`, `../level-kit/`, `DIRECTION.md`, any brief or any other level's folder. If the shared port has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no ship, crane, box, slip, agent, person, animal, sound, tube or simulation of your own. They come from `port/`. Everything that happens to a box comes from `port/sim.js`. Every Discovery Point is given through `port/points.js`, with the event names in your brief, and each is given once.

## 3. The owner's rules

- Florence is never wrong. A mistake belongs to an agent, to a message between agents, or to a job that nobody owns, and Florence helps the child check it. Florence never proposes where a box goes, never books a crane, never guesses, never predicts how a run will go, and never says how sure she is.
- There is no budget, score, star, mark out of ten, failable timer or way to lose. Discovery Points are shown only as pennants and never as a number, in words or in figures.
- Mouse only. The game is for laptop and computer screens. Do not build or check anything for phones.
- Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke".
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, tag, jacket, crane, lamp, stripe on the ground, flag or pennant is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `port/alive.js`, and what is only alive feels like a toy and never looks like a button.
- **Evidence before marks, and never colour alone.** The child sees what happened, then reads a count of things, and only then sees a tick, a dash or a cross, each with its own shape.
- Every corner label says "This is a trial level. Its words are placeholders."
- Do not call any outside service for words. Put no model names in any file. Nothing a child does leaves the device.

## 4. The rules of feel

1. **People and agents are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished. Where the camera is high, the spyglass carries the faces.
2. **The light is low or broken, and the picture has depth.** No flat noon, no picture that is mostly grey, at least five colours of box in any view of the yard, near things sharp and far things paler and bluer. The sea is never one flat colour.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, and none lies over a target, another label, a bubble or a bar. Open one card or bubble at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's box is never empty**, in any step, wait or repeat.
8. **Florence's words and the counters always agree.** Make each result one object, and make every sentence, tag, counter, ring and mark from that one object. A sentence that says something went well must be impossible to show beside a tag that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind word from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Moving things are believable.** Nothing passes through anything else. Cranes never pass each other on the rail. Carriers and lorries keep to lanes, drive on the left, queue behind what is in front and stop at barriers. Boats go round the quay, not through it. A box is always on a ship, on a crane's wires, on a pad, on a carrier, in a row or on a lorry, and never floats. Check every run for this in pictures taken half a second apart.
12. **A hand-off can be seen.** Whenever work passes from one agent to the next, a canister travels the tube between them, and the child can follow it with the eye.
13. **No camera ever ends inside a box, a crane's leg, a wall, a person or an agent**, for any choice the child can make.
14. **Nothing is ever cut by a bar or the edge** at 1280 by 720, 1366 by 768, 1920 by 1080 or 1024 by 768, and nothing needs a scroll or the mouse wheel.
15. **Fog and night are pictures, not darkness.** In the fog every target is plain at the moment it is needed. At night the picture is blue and readable and no part of it is black.

## 5. Rendering

Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`, unless the main session tells you that you are working on the owner's MacBook, in which case follow the instructions you are given for that machine. Do not install Playwright. Drawing in software is slow and other builders are rendering too. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port number the direction gives you. Never kill a process you did not start.

## 6. Two scripts, and what each proves

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints every page error, the record, the Discovery Point events earned, and the four counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12, or what your brief says) and the seconds to the first action (within 30). It also checks, at every result, that each figure in Florence's sentence equals the tag that shows the same thing, and fails if they differ. `--again` takes the try-again path; `--size 1024x768`, `--size 1366x768` and `--size 1920x1080` change the size; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.port.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label, every counter and every pennant, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, never give a Discovery Point for clicking about, and never show words that are untrue.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place), and check that none of them changed a plug lamp, a signal flag, a slip, the clock or the tide.
6. Do the careful play again at 1024 by 768, at 1366 by 768 and at 1920 by 1080.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 7. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Is any label over a target? Does anything pass through anything else? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. No template words.

## 8. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 10 or 11 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. An independent reviewer who did not build the game will judge the contact sheets, and then play the joined game with the mouse, once straight through, once carelessly and once going back into levels from the port map. Their repairs are instructions.

## 9. The builder of the port has four more duties

1. Prove every "result that must come out" in every brief with `port/sim-check.mjs`, run by plain Node, and list the results in `port/README.md`. For Port Rush, run every combination of the six switches and the answers and check that the result object and Florence's sentence agree for each.
2. Deliver the seven postcards named in section 14 of the direction, and rework the port until each is a picture to be proud of, before any level is started. Send the fog postcard and the night postcard first.
3. Give `port/alive.js` an answer for every kind of thing the port can draw, so that no level has anything dead in it.
4. Make `port/points.js` give each named event once only, keep the list in the record, and draw the pennants from that list alone, on the mast and in the small row, so that the two can never differ.

## 10. The builder of the joined game has four more duties

1. The port map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Berth boards that are not open answer a click with a full sentence that says what to do first.
4. When the game is finished with fewer than 15 pennants, the map marks each level that still has one to earn with a small pale pennant on its berth board, and nothing is locked.

## 11. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
