# Rules for every builder of Festival Frenzy

> **Revised on 14 December 2026** so that it agrees with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after these rules were first written. If the update and these rules are ever found to disagree, the update wins and you note the place in `QUESTIONS.md`.

Festival Frenzy is game 7 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the independent reviews of Sky Routes found.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `docs/redesign/GAMES-7-12-UPDATE.md`; `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `ground/README.md` once the ground exists; the `README.md` of each shared folder you will use (`../pressable/`, `../instruct/`, `../discovery/`, `../world/` for the opening and the joined game, `../debrief/` for the finale); the last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`; section 6 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` (the short rules I1 to I9, D1 to D8, F1 to F5 and V1 to V7); the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; and `../level-kit/README.md`. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read all three plays in `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten words for the child: the words a child reads are written by the Sonnet 5.5 writer, and never by a builder. Where the brief needs a sentence that it does not give (the brief says "the writer's sentence" and names it in `WORDS-NEEDED.md`), use the writer's sentence if it has arrived; if it has not, leave the place empty, or keep the working name the brief gives for a button, list the place in `NEW-WORDS.md` in the `game` folder, and carry on.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `ground/`, `../level-kit/`, `../pressable/`, `../instruct/`, `../discovery/`, `../world/`, `../debrief/`, `DIRECTION.md`, any brief or any other level's folder. If the shared ground has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no stage, tent, person, machine, crowd, sound or suggestion rule of your own, and no meter, menu, title screen, instruction pattern, question sheet or button effect of your own: those come from the shared folders. They come from `ground/`. Every suggestion Tip makes comes from `ground/tip.js`, and every crowd from `ground/crowd.js`.

## 3. The owner's rules

- **Florence cannot be wrong** (owner, 7 Dec 2026). Tip is the machine that is narrow, that shouts about what is popular and that boosts an untrue clip. Florence shows what Tip counted, counts honestly what happened, and helps the child check. Florence never says a clip is true or untrue before the child holds proof, never says how sure she is, and never says anything that the counters beside her do not show.
- There is no budget, score, star, mark out of ten, failable timer or way to lose. The child never sees the word "points" or a number for discoveries, anywhere.
- Mouse only. The game is made for laptop and computer screens. Do no work for phones and check nothing at phone sizes. Check at 1280 by 720 and at 1366 by 768. Do nothing for touch. Where a document says "swipe", this game has a fling with the mouse and a button that does the same, and no word on any screen says "swipe" or "tap".
- Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button, card or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution".
- The child can try again without limit. Earlier tries stay on show, are kept in the record so that they are still listed on a later visit, and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, flag, lantern, stage light, sunset, brass instrument or crew vest is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable.
- **Only the most likely next press has the turning outline.** Every other pressable thing stays still. No glow, halo or sparkle stands round any waiting button, plate, ring, card or sign, and you add none of your own (no yellow `drop-shadow`, no glowing `box-shadow`). Use `../pressable/` for all of it.
- **Words that only tell have no pill, box, outline or shadow.** On the picture they are white with a thin dark edge. Real things in the festival that carry words (the programme board, a notice, a card, a stall's sign) are drawn as paper, cloth or wood, without yellow and without a button's edge or shadow.
- **No menu.** A level's corner holds one round map button made with `cornerButton({ map })`, and nothing else stands along the top.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `ground/alive.js`, and what is only alive feels like a toy and never looks like a button. Things that are evidence give no toy reaction while a test is running.
- Evidence comes before any mark, and nothing is told by colour alone: every kind has a picture sign and a flag shape, every ribbon a pattern, every mark its own shape.
- Nothing the child does leaves the device. The child types nothing. No name of a real person, band, company or product appears anywhere; the made-up names in the direction are the only names.
- Nobody in the game is blamed, frightened or put in danger. A crowded stage is shown by a steward's "Full" sign and people waiting outside a rope, never by anyone being pushed or hurt. The child never goes among strangers alone: Pia the steward is there and does the asking.
- Nothing on any screen says "trial" or "placeholder". There is no corner label.
- Words for children are written by the Sonnet 5.5 writer through the main session. Do not write them yourself and do not call any outside service for words. Put no model names in any file.

## 4. The rules of feel that the earlier games taught

1. **People are close and have faces.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished. The four feelings (a wide grin, a smile, a flat mouth, a yawn) must be told apart at the smallest size your brief uses.
2. **The picture has depth and living colour.** Near things are sharp, far things paler and bluer, cloth moves, and no picture is three quarters one colour. Night is blue and readable, and no part of any picture is plain black.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click, and Florence says so the first time.
4. **Labels never cover targets.** Labels do not catch the mouse, they sit where the brief puts them, each is joined to its thing by a short line, and none lies over a target, a face, another label, a bubble or a bar. Open one bubble at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's band is never empty of words**, in any step, wait, glide or repeat, and on the journey. The one exception is a question screen, where the reading is on the question's sheet.
8. **Florence's words and the counters always agree.** Make each result one object, and make every sentence, sign, counter, face, ring and mark from that one object. A sentence that says something went well must be impossible to show beside a counter that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click or a drop that misses gets a kind word from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Evidence first.** The child sees what happened to the people, then reads the count, and only then sees a tick, a dash or a cross.
12. **No camera ever ends inside a tent, a wall, a tree, a person or a crowd**, for any choice the child can make. Check the closing picture of your level, and every moving camera, for every outcome that changes where things stand.
13. **Nothing is ever cut by the band or the edge** at 1280 by 720 or at 1366 by 768, and nothing needs a scroll or the mouse wheel.
14. **Moving things are believable.** Crowd figures, visitors and performers walk on paths and grass only, keep to the right, go round each other, and never pass through a thing or each other. Record ten seconds of every scene with a moving crowd and look at it.
15. **A click that comes too early is answered.** If the child clicks something while a scene is still playing, Florence says in a sentence that it will be ready in a moment; the click is never swallowed in silence.

16. **Instructions are pages, and no needed sentence leaves on a timer.** Build each instruction run with `pages()` and each held sentence with `hold()` from `../instruct/`, exactly as your brief lists them. Do not write `await wait(n)` followed by new words for any sentence your brief marks as a page or as held. While pages show, nothing in the picture answers a press except the round map button, and on a `tryIt` page only the practice thing does.
17. **A pointing ring rings its target.** Every `point()` ring must stand round the thing its page speaks about and lie wholly inside the picture at 1280 by 720 and at 1366 by 768. Take a picture of each.
18. **A notice never covers a pressable thing.** Call `glass(DISCOVERIES, { slip: 'top' })`, keep the strip beside the map button free of anything pressable, and take a picture at the moment a slip appears, with the next press in view.
19. **Every step has an address.** `?at=<name>` opens your level at each step and at each instruction page your brief names, with the ready-made record, in one page load.
20. **Nothing is final without its own button, and every choice can be changed.** Build the ways back your brief lists under "Looking again and changing a choice".
21. **A scene starts once.** Start your level's scene only when the child reaches it. The opening must not start its scene at the gate behind the title screen or the world map.
22. **Turning takes the short way round**, a change of scene is one eased move or one fade of about half a second, nothing hovers above the ground, and no two surfaces share one place (rules V1 to V7 of the shared plan).

## 5. Rendering

Use the pre-installed Playwright Chromium. Do not install Playwright. In the cloud container, launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow. On the owner's MacBook, use the browser tool as the main session tells you. In the cloud, take single pictures of single page loads through the `?at=` addresses, one browser at a time; whole plays are run by the main session on the owner's MacBook, in a separate folder, so hand over the exact commands. Never stop a run and delete its pictures: a new run goes to a new pictures folder. Check every module you write with `node --input-type=module --check < file`, because a plain `--check` misses a name declared twice in a module. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never kill a process you did not start.

## 6. Two scripts, and what each proves

**A play script is part of the level.** Whenever your level gains, loses or changes a step, a page or a button, change `play.mjs` and `mouse.mjs` in the same piece of work, tell the builder of the joined game so that `game/play.mjs` changes too, and run them before you report. In games 4 to 6 the play scripts fell behind the levels and every whole play stopped until they were repaired.

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, moving through every instruction page with the module's own buttons (`[data-instruct="next"]` and the others, pressed with `{ force: true }`), saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints every page error, the record, the discoveries made (`window.discovery.got()`), and the four counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12) and the seconds to the first action (within 30). It also checks, at every result, that each number in Florence's sentence equals the counter that shows the same thing, and fails if they differ. It leaves each instruction page showing for 30 seconds without touching the mouse and fails if the words in the band have changed. `--again` takes the try-again path; `--back` plays the level a second time and checks that "Skip the instructions" is offered and works; `--size 1366x768` changes the size; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.fest.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label and every counter, click the picture while instruction pages show, press "Back" and "Next" quickly in turn, press "Show me" twice, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, and never show words that are untrue.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Do the careful play again at 1366 by 768.
7. Leave the level half-way and come back, and check that it starts cleanly and that earlier tries are still listed.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 7. Discoveries

The child sees "discoveries" and never "points" or a number. Use the shared module `../discovery/` and the ledger `ground/discoveries.js`, and build no meter, mark or sound of your own for them.

1. Call `glass(DISCOVERIES, { slip: 'top' })` once when your level's page is built. The opening hides the glass until the balloon has landed, and the finale hides it on the question screens.
2. Each brief lists its three discoveries and exactly when each is made. Call `found(DISCOVERIES, id, { at })` at that moment only, with `at` set to the thing on the screen that the discovery is about, and never for anything else.
3. A discovery for testing is given when the result is on the screen, not when the button is pressed.
4. Nothing in your level waits for a discovery, reads how many there are, or praises or regrets them.
5. Your `play.mjs` must show that the sample path makes the discoveries the brief expects. Your `mouse.mjs` careless play must show that clicking at random makes none of the ones the brief ties to evidence.
6. Take a picture at the moment a slip appears and check that it covers nothing pressable.

## 8. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does more than one thing on any screen have the turning outline? Does any label that only tells have a box, a pill or an outline? Is any label, slip or notice over a target or a face? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. No template words.

## 9. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 8 to 12 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. A Fable design agent that did not build the game judges the proud test from the pictures and writes `PROUD-PLAN.md`, which you then carry out. An independent reviewer who did not build the game will judge the contact sheets, and then play the joined game with the mouse, once straight through, once carelessly and once going back into levels from the home view. Their repairs are instructions.

## 10. The builder of the ground has six more duties

1. Prove every "result that must come out" in every brief with `ground/tip-check.mjs`, run by plain Node, and list the results in `ground/README.md`. This covers the queues of Pick the Line-up, the routes, walks and smiles of For You Festival, Bo's hours in The Bubble, the crowd's shares and three counts in Go Viral!, and the two counts of Fake Out!.
2. Deliver the eight postcards named in section 15 of the direction, and rework the ground until each is a picture to be proud of, before any level is started.
3. Give `ground/alive.js` an answer for every kind of thing the ground can draw, so that no level has anything dead in it.
4. Prove the crowd: record 300 figures moving from an even spread to one stage and back, and show that none passes through a tent, a rope or another figure and that queues form lines.
5. Write `ground/discoveries.js` exactly as section 7 of the direction lists the fifteen discoveries, with the writer's sentences from `WORDS-NEEDED.md` for each `why` and `clue` and for the fact card, and check that the module writes no warning to the console for it. If the module refuses the game's name, write that in `QUESTIONS.md` and report it; do not edit the module.
6. Draw each of the four emblems so that it is told from the others by outline alone at 48 pixels, and each of the five kinds' flags so that it is told by shape alone at 24 pixels.

## 11. The builder of the joined game has nine more duties

1. The home view is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the home view before and after.
2. Florence's words on the home view are made from the same record as the picture.
3. Banners that are not open answer a click with a full sentence that says what to do first. Only the next banner that has not been played has the turning outline.
4. A new game begins with the title screen and the world map of section 6 of the direction, from `../world/`. A game that is part-way through opens on the home view. The opening's scene is not started behind the title screen.
5. The home view has the round globe button at the top left and the row "My discoveries", "Start a new game" and the music button at the top right, and no menu. A level's frame has the round map button and nothing else along the top.
6. Set up the discovery module once with `discoveries(DISCOVERIES, …)`, call `refresh()` each time the home view is shown and `reset()` from "Start a new game". The book lists the five middle levels by name. No number is shown anywhere.
7. When the finale ends, the game goes to the world map with `?from=fest`.
8. The leader's link `?finale=1` opens the finale from the home view, and the finale then claims nothing the child has not done.
9. Write and keep `game/play.mjs`, which plays the whole game from the title screen to the world map, and `game/quiz-check.mjs`, which runs the shared one-sheet check with `--one-sheet`. Then go through the release check of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`, route by route, and report each route as passed or not.

## 12. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; the discoveries your sample path made; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
