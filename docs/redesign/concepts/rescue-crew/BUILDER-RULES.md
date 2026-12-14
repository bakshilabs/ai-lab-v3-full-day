# Rules for every builder of Rescue Crew

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

Rescue Crew is game 11 of the AI Lab for children aged 8 to 12. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the independent reviews of Sky Routes found.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `valley/README.md` once the valley exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; and `../level-kit/README.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them, and `../city-streets/ALIVE-PLAN.md` for how things that are only alive should feel.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten words for the child.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `valley/`, `../level-kit/`, `DIRECTION.md`, any brief or any other level's folder. If the shared valley has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no station, person, machine, vehicle, card, sound or result of your own. They come from `valley/`. Every time, every outcome and every vehicle's whereabouts comes from `valley/day.js`.

## 3. The owner's rules

- **Florence is never wrong.** A mistake belongs to Tally, to Scout or to a sensor, or to a report that was old or incomplete. Florence never recommends a plan that can turn out wrong, never guesses, never says how sure she is and never carries the three lamps. She says what a machine said, where it came from, what is known and not known, how the child could check, and what happened.
- There is no budget, coin, score, star, mark out of ten, failable timer or way to lose. The Discoveries line shows no number.
- **Nothing depends on the speed of the child's hand.** The story clock moves only when the child does something that the brief says takes time. Never start a countdown, never hurry the child with a sound or a flashing thing, and never give a Discovery for being quick.
- Mouse only. Build and check for laptop and computer screens: 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768. Do nothing for phones.
- Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke". Chimneys and compost give off steam.
- The child can try again without limit. Trying again turns the clock back in view, earlier tries stay on show and can be shown again, repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, tag, lamp, window, lantern, jacket or vehicle is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `valley/alive.js`, and what is only alive feels like a toy and never looks like a button.
- **Evidence first, and never colour alone.** A result is shown as what happened, then a sentence with a count or a time, then a tick, a dash or a cross. Machine paper, human paper and the child's own photographs differ in shape as well as colour. A question mark window is hatched as well as marked.
- Every corner label says "This is a trial level. Its words are placeholders."
- Do not call any outside service for words. Put no model names in any file. Use no names of real people.

## 4. The rules of calm, which belong to this game

1. **Nobody is shown hurt, unwell in a frightening way, afraid or in danger.** Every person who waits is warm enough, is with someone or on the telephone to someone, and is smiling or at worst bored or chilly. If a picture you have made could worry a child of eight, it is wrong, whatever the brief seems to allow.
2. **There are no sirens, alarms, shouts, crashes or fast flashing lights.** Vehicle lamps blink slowly in orange. Telephones chime. A wrong send is a low soft knock.
3. **The worst outcomes are written in the briefs and are the worst that may be shown.** A neighbour arrives with a sledge; people sit in coats and blankets; a barn roof bends. Do not make any of them look worse than the words say.
4. **No machine is mocked.** Tally and Scout are members of the crew. When one is wrong, people shrug or laugh kindly, and Florence says where its news came from.
5. **Night and dusk are blue and readable, never black.** The snow lights the scene.

## 5. The rules of feel that Sky Routes taught

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The picture has depth and the snow is never flat white.** Blue shadows, cream and pink light, far land paler and bluer, warm windows against the cold.
3. **The camera never moves while the child holds or drags anything**, with the one exception written in the Search Drone brief, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, and none lies over a target, another label, a bubble or a bar. Open one bubble and one source card at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines.
7. **Florence's box is never empty**, in any step, wait or repeat.
8. **Florence's words and the cards always agree.** Make each result one object from `valley/day.js`, and make every sentence, card, flag, window and mark from that one object. A sentence that says something went well must be impossible to show beside a card that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind word, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **No camera ever ends inside a tree, a wall, a person or a machine**, for any choice the child can make, and nothing that moves passes through anything else. Vehicles keep to the roads and to their side of them, and a vehicle that is away is not also in its bay.
12. **Nothing is ever cut by a bar or the edge** at any of the four screen sizes, and nothing needs a scroll or the mouse wheel.

## 6. Discovery Points

Award a Discovery only through `valley/points.js`, only for the exact act your brief names, and only once ever, however many times the level is played. Never award one for pressing a button that the story requires, for speed, or for a second doing of the same thing. When one is awarded, colour the pennants with their flutter and one quiet note, and do nothing else: no banner, no number, no words of praise.

## 7. Rendering

Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`, unless the main session tells you that you are working on a machine with its own graphics and gives you another way. Do not install Playwright. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never kill a process you did not start.

## 8. Two scripts, and what each proves

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, and prints every page error, the record, the Discoveries earned, and the four counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12) and the seconds to the first action (within 30). It also checks, at every result, that each number and each time in Florence's sentence equals the card that shows the same thing, and fails if they differ. `--again` takes the try-again path; `--size` takes `1024x768`, `1366x768` and `1920x1080`; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.rescue.targets` for this purpose only) and then uses only the mouse: move, press, hold, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label, card and counter, drop a dragged thing outside every target, let go of every hold too early, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, never show words that are untrue, and never award a Discovery for any of it.
3. For every drag and every hold, also do it the click-only way.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Sit still for 60 seconds at a moment when the child is deciding, and check that the story clock has not moved and that nothing has hurried the child.
7. Do the careful play again at 1024 by 768, 1366 by 768 and 1920 by 1080.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 9. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Is any label over a target? Could any picture worry a child? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. No template words.

## 10. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 8 to 12 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or number. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. An independent reviewer who did not build the game will judge the contact sheets, and then play the joined game with the mouse, once straight through, once carelessly and once going back into levels from the valley map. Their repairs are instructions.

## 11. The builder of the valley has four more duties

1. Write `valley/day.js` from the numbers in all seven briefs, and prove every "result that must come out" in every brief with `valley/day-check.mjs`, run by plain Node. List the results in `valley/README.md`. If a result does not come out with the numbers in a brief, change the numbers by the smallest amount that makes all of them come out, and write the change in `QUESTIONS.md`. That is tuning a number, not a design decision.
2. Deliver the seven postcards named in section 16 of the direction, and rework the valley until each is a picture to be proud of, before any level is started.
3. Give `valley/alive.js` an answer for every kind of thing the valley can draw, so that no level has anything dead in it.
4. Build the cards in `valley/cards.js` (the need card, the three kinds of paper, the three lamps, the source card) once, and show each in a sample picture at its smallest size with every word readable.

## 12. The builder of the joined game has four more duties

1. The valley map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Signboards that are not open answer a click with a full sentence that says what to do first.
4. The Discoveries line on the map and in the closing shows exactly what `points` holds, and the fact card turns over at 15 coloured pennants and not before.

## 13. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
