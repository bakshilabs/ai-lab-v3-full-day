# Rules for every builder of Festival Frenzy

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

Festival Frenzy is game 7 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the independent reviews of Sky Routes found.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `ground/README.md` once the ground exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; and `../level-kit/README.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read all three plays in `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten words for the child.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `ground/`, `../level-kit/`, `DIRECTION.md`, any brief or any other level's folder. If the shared ground has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no stage, tent, person, machine, crowd, sound or suggestion rule of your own. They come from `ground/`. Every suggestion Tip makes comes from `ground/tip.js`, and every crowd from `ground/crowd.js`.

## 3. The owner's rules

- **Florence cannot be wrong** (owner, 7 Dec 2026). Tip is the machine that is narrow, that shouts about what is popular and that boosts an untrue clip. Florence shows what Tip counted, counts honestly what happened, and helps the child check. Florence never says a clip is true or untrue before the child holds proof, never says how sure she is, and never says anything that the counters beside her do not show.
- There is no budget, score, star, mark out of ten, failable timer or way to lose. Discovery Points are never shown as a number, anywhere.
- Mouse only. The game is made for laptop and computer screens. Do no work for phones and check nothing at phone sizes. Where a document says "swipe", this game has a fling with the mouse and a button that does the same.
- Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button, card or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution".
- The child can try again without limit. Earlier tries stay on show, are kept in the record so that they are still listed on a later visit, and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, flag, lantern, stage light, sunset, brass instrument or crew vest is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `ground/alive.js`, and what is only alive feels like a toy and never looks like a button. Things that are evidence give no toy reaction while a test is running.
- Evidence comes before any mark, and nothing is told by colour alone: every kind has a picture sign and a flag shape, every ribbon a pattern, every mark its own shape.
- Nothing the child does leaves the device. The child types nothing. No name of a real person, band, company or product appears anywhere; the made-up names in the direction are the only names.
- Nobody in the game is blamed, frightened or put in danger. A crowded stage is shown by a steward's "Full" sign and people waiting outside a rope, never by anyone being pushed or hurt. The child never goes among strangers alone: Pia the steward is there and does the asking.
- Every corner label says "This is a trial level. Its words are placeholders."
- Do not call any outside service for words. Put no model names in any file.

## 4. The rules of feel that the earlier games taught

1. **People are close and have faces.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished. The four feelings (a wide grin, a smile, a flat mouth, a yawn) must be told apart at the smallest size your brief uses.
2. **The picture has depth and living colour.** Near things are sharp, far things paler and bluer, cloth moves, and no picture is three quarters one colour. Night is blue and readable, and no part of any picture is plain black.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click, and Florence says so the first time.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, each is joined to its thing by a short line, and none lies over a target, a face, another label, a bubble or a bar. Open one bubble at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's box is never empty**, in any step, wait, glide or repeat, and on the journey.
8. **Florence's words and the counters always agree.** Make each result one object, and make every sentence, sign, counter, face, ring and mark from that one object. A sentence that says something went well must be impossible to show beside a counter that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click or a drop that misses gets a kind word from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Evidence first.** The child sees what happened to the people, then reads the count, and only then sees a tick, a dash or a cross.
12. **No camera ever ends inside a tent, a wall, a tree, a person or a crowd**, for any choice the child can make. Check the closing picture of your level, and every moving camera, for every outcome that changes where things stand.
13. **Nothing is ever cut by a bar or the edge** at 1280 by 720, 1366 by 768, 1920 by 1080 or 1024 by 768, and nothing needs a scroll or the mouse wheel.
14. **Moving things are believable.** Crowd figures, visitors and performers walk on paths and grass only, keep to the right, go round each other, and never pass through a thing or each other. Record ten seconds of every scene with a moving crowd and look at it.
15. **A click that comes too early is answered.** If the child clicks something while a scene is still playing, Florence says in a sentence that it will be ready in a moment; the click is never swallowed in silence.

## 5. Rendering

Use the pre-installed Playwright Chromium. Do not install Playwright. In the cloud container, launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow. On the owner's MacBook, use the browser tool as the main session tells you. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never kill a process you did not start.

## 6. Two scripts, and what each proves

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints every page error, the record, the Discovery Point events earned, and the four counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12) and the seconds to the first action (within 30). It also checks, at every result, that each number in Florence's sentence equals the counter that shows the same thing, and fails if they differ. `--again` takes the try-again path; `--size 1024x768`, `--size 1366x768` and `--size 1920x1080` change the size; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.fest.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label and every counter, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, and never show words that are untrue.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Do the careful play again at 1024 by 768, at 1366 by 768 and at 1920 by 1080.
7. Leave the level half-way and come back, and check that it starts cleanly and that earlier tries are still listed.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 7. Discovery Points

Each brief lists its three point events and exactly what earns each. Give an event through `ground/points.js` only, once, at the moment the brief names, and never for anything else. Do not show a number, a total or the word "points" to the child. In a level, the only sign is the small lantern-shaped mark in the corner, which glows once with a small bell. Your `play.mjs` must show that the sample path earns the events the brief expects, and your `mouse.mjs` careless play must show that random clicking earns none that the brief ties to evidence.

## 8. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Is any label over a target or a face? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. No template words.

## 9. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 8 to 12 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. An independent reviewer who did not build the game will judge the contact sheets, and then play the joined game with the mouse, once straight through, once carelessly and once going back into levels from the home view. Their repairs are instructions.

## 10. The builder of the ground has five more duties

1. Prove every "result that must come out" in every brief with `ground/tip-check.mjs`, run by plain Node, and list the results in `ground/README.md`. This covers the queues of Swipe the Line-up, the routes, walks and smiles of For You Festival, Bo's hours in The Bubble, the crowd's shares and three counts in Go Viral!, and the two counts of Fake Out!.
2. Deliver the eight postcards named in section 15 of the direction, and rework the ground until each is a picture to be proud of, before any level is started.
3. Give `ground/alive.js` an answer for every kind of thing the ground can draw, so that no level has anything dead in it.
4. Prove the crowd: record 300 figures moving from an even spread to one stage and back, and show that none passes through a tent, a rope or another figure and that queues form lines.
5. Draw each of the four emblems so that it is told from the others by outline alone at 48 pixels, and each of the five kinds' flags so that it is told by shape alone at 24 pixels.

## 11. The builder of the joined game has five more duties

1. The home view is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the home view before and after.
2. Florence's words on the home view are made from the same record as the picture.
3. Banners that are not open answer a click with a full sentence that says what to do first.
4. The lantern string shows exactly the events in the record, twenty lanterns in all, with no number. Its card shows what each level's lanterns are for. The envelope glows only when fifteen or more are lit.
5. The leader's link `?finale=1` opens the finale from the home view, and the finale then claims nothing the child has not done.

## 12. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; the Discovery Point events your sample path earned; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
