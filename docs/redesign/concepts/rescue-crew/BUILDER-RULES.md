# Rules for every builder of Rescue Crew

> **Revised on 14 December 2026** to agree with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after these rules were first written. The revision is carried through these rules, `DIRECTION.md` and every level brief. If a disagreement with the update is still found, the update wins, and you note the place in `QUESTIONS.md`.

Rescue Crew is game 11 of the AI Lab for children aged 8 to 12. One director made every design decision: the story, the place, the look, the cameras, the words, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm and take in what the independent reviews of Sky Routes found.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: `../../GAMES-7-12-UPDATE.md`; `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `WORDS-NEEDED.md` and, once the writer has answered it, `WORDS-WRITTEN.md`; `valley/README.md` once the valley exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; `../level-kit/README.md`; and the `README.md` of each shared module you use: `../pressable/`, `../instruct/`, `../discovery/`, `../world/` (the opening and the joined game) and `../debrief/` (the closing). The last section of `../../CLICKABLE-AND-CLUTTER.md` and sections 4 and 6 of `../../BACKLOG-4-6-SHARED-PLAN.md` are the standard for what can be pressed, for instructions and for the hand. For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. Then read `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them, and `../city-streets/ALIVE-PLAN.md` for how things that are only alive should feel.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it, or as `WORDS-WRITTEN.md` gives it where the brief points to a numbered sentence of `WORDS-NEEDED.md`. **Words for the child are written by the Sonnet 5.5 writer and never by a builder.** Do not invent, reword or shorten a sentence. If you need a sentence that neither file gives, list it in `game/NEW-WORDS.md` with its place and what it must say, leave the place empty, and carry on.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
3. Do not edit `valley/`, `../level-kit/`, `../pressable/`, `../instruct/`, `../discovery/`, `../world/`, `../debrief/`, `DIRECTION.md`, any brief or any other level's folder. If the shared valley has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no station, person, machine, vehicle, card, sound or result of your own. They come from `valley/`. Build no meter, menu, instruction pager, question panel or world map of your own. They come from the shared modules. Every time, every outcome and every vehicle's whereabouts comes from `valley/day.js`.

## 3. The owner's rules

- **Florence is never wrong.** A mistake belongs to Tally, to Scout or to a sensor, or to a report that was old or incomplete. Florence never recommends a plan that can turn out wrong, never guesses, never says how sure she is and never carries the three lamps. She says what a machine said, where it came from, what is known and not known, how the child could check, and what happened.
- There is no budget, coin, score, star, mark out of ten, failable timer or way to lose. The child never sees the word "points" or a number of discoveries.
- **Nothing depends on the speed of the child's hand.** The story clock moves only when the child does something that the brief says takes time. Never start a countdown, never hurry the child with a sound or a flashing thing, and never award a discovery for being quick.
- Mouse only, laptop and computer screens only. Build and check at 1280 by 720 and 1366 by 768. Do nothing for phones or for touch. Nothing is swiped, typed or scrolled.
- Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke". Chimneys and compost give off steam.
- **Review and recovery in every level.** The child can try again without limit. Trying again turns the clock back in view, earlier tries stay on show and can be shown again, repeats play at twice the speed, and Florence says so. Before a test the child can lift, move or take back anything they have set. After a result that is not the best, the things that deserve another look carry the teal dashed ring, with no word about what is wrong. Going back never removes a discovery, a mark on the valley or a finished level.
- **"Pause"** stands at the left end of the band while the morning runs in Triage Desk and while each hour runs in Resource Board, and becomes "Carry on". No other level has a clock that runs for more than five seconds.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No title, label, chip, counter, tag, lamp, window, lantern, jacket or vehicle is in that yellow or has the look of a button. Everything clickable is yellow and looks clickable.
- **Only the most likely next press has the turning outline.** Your brief names it for every step; where it names none, nothing has it. Every other pressable thing is still. Add no glow, halo, hop, sparkle, yellow `drop-shadow` or glowing `box-shadow` to anything.
- **A thing that only tells has no pill, box, outline, fill or shadow.** Words on the picture are white with a thin dark edge. Words on paper and in the band are dark. There is no top bar: the level's name shows as plain white words for about three seconds and fades.
- **No menu.** The corner holds one round map button made with `cornerButton` from `../pressable/pressable.js`, and nothing else is ever put at the top left.
- **A notice never covers a pressable thing.** Call `glass(DISCOVERIES, { slip: 'top' })`, and take a picture of every notice (the discovery slip, a bubble, a source card, a round picture, a result card) at the moment it appears.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `valley/alive.js`, and what is only alive feels like a toy and never looks like a button.
- **Evidence first, and never colour alone.** A result is shown as what happened, then a sentence with a count or a time, then a tick, a dash or a cross. Machine paper, human paper and the child's own photographs differ in shape as well as colour. A question mark window is hatched as well as marked.
- Nothing on any screen says "trial" or "placeholder".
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
7. **The band or a bubble always holds the sentence of the moment**, in any step, wait or repeat. When a person in the picture speaks, pass `pages()` and `hold()` a `say` function that puts that page's words in the person's bubble and clears Florence's words.
7a. **No sentence the child needs is replaced by a timer.** Use `pages()` for instructions and `hold()` for a sentence that reports or says what comes next, exactly as your brief lists them. Never write a fixed wait followed by new words. A `tryIt` page offers "Show me", and its demonstration never counts as the child's own action and writes nothing to the record. Give each run the `seen` name in your brief, so that a second play offers "Skip the instructions". While pages show, nothing in the picture can be pressed except the round map button: `valley/click.js` carries the rule from the instruct module's `README.md`, and your own hit boxes in the 3D picture answer `false` while `document.body.dataset.instruct` is `'on'`, and on a `tryIt` page all but the practice thing do.
7b. **A pointing ring rings its target.** Every `point()` in your level is pictured at 1280 by 720 and at 1366 by 768, with the ring round the right thing and wholly on the screen.
8. **Florence's words and the cards always agree.** Make each result one object from `valley/day.js`, and make every sentence, card, flag, window and mark from that one object. A sentence that says something went well must be impossible to show beside a card that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind word, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **No camera ever ends inside a tree, a wall, a person or a machine**, for any choice the child can make, and nothing that moves passes through anything else. Vehicles keep to the roads and to their side of them, and a vehicle that is away is not also in its bay.
12. **Nothing is ever cut by a bar or the edge** at either screen size, and nothing needs a scroll or the mouse wheel.
13. **Your level does not start behind another screen.** Build and start your scene only when your level is shown. The opening builds only the clouded world map behind the title screen and starts the tower room after the ride.

## 6. Discoveries

Use the shared module `../discovery/` and nothing of your own. Call `glass(DISCOVERIES, { slip: 'top' })` once when your page is built (the opening calls it when the tower room appears, and the closing hides the glass on its question screens with `{ show: false }`). Award a discovery only with `found(DISCOVERIES, id, { at })`, only for the exact act your brief names, at the moment your brief names, with the `at` your brief names. Never award one for a press that the story requires, for speed, for clicking about, for a quiz answer or for a second doing of the same thing. Add nothing to what the module shows: no banner, no number, no words of praise. Nothing in your level may read the total or wait for a discovery. Your play script reads `window.discovery.got()` to check what was awarded.

## 7. Rendering

Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`, unless the main session tells you that you are working on a machine with its own graphics and gives you another way. Do not install Playwright. In the cloud a render is one or two pictures a second, so take single pictures of single page loads with `?at=`, one browser at a time, and leave whole plays to the main session, which runs them on the owner's MacBook. Use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never kill a process you did not start. Never stop a run and delete its pictures: a new run goes to a new pictures folder. Check every module with `node --input-type=module --check < file`, because a plain `--check` misses a name declared twice in a module.

## 8. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** Write it with the level and keep it up with the level: whenever a step, a page or a button is added, moved or removed, change `play.mjs` and the joined game's `game/play.mjs` in the same piece of work. It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, and prints every page error, the record, the discoveries awarded (`window.discovery.got()`), and the four counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12) and the seconds to the first action (within 30). It also checks, at every result, that each number and each time in Florence's sentence equals the card that shows the same thing, and fails if they differ. On every instruction page and every held sentence it leaves the page showing for 30 seconds without touching the mouse and fails if the words in the band or the bubble have changed. It presses the instruct module's buttons by `[data-instruct="next"]`, `[data-instruct="last"]`, `[data-instruct="back"]`, `[data-instruct="skip"]` and `[data-instruct="showme"]`. It checks that at most one thing on the screen carries `data-press="next"` at every step, and that it is the one your brief names. `--again` takes the try-again path; `--second` plays the level a second time and takes "Skip the instructions"; `--size 1366x768` plays at the second size; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.rescue.targets` for this purpose only) and then uses only the mouse: move, press, hold, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone.
2. Play it carelessly: click during every animation, double-click every button, click every label, card and counter, drop a dragged thing outside every target, let go of every hold too early, click the empty picture ten times, press "Back" on every instruction page, click the picture while pages show, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty band with no bubble, never skip a step unseen, never show words that are untrue, and never award a discovery for any of it.
3. For every drag and every hold, also do it the click-only way.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place).
6. Sit still for 60 seconds at a moment when the child is deciding, and check that the story clock has not moved and that nothing has hurried the child.
7. Do the careful play again at 1366 by 768.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 9. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Has more than one thing the turning outline? Has any label a pill, a box or an outline? Does any notice cover something pressable? Does any word say "points", "trial" or "placeholder"? Is any label over a target? Could any picture worry a child? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, every place where words wait for the child and which of `pages()` or `hold()` it uses, and a real list of what is still weak. No template words.

## 10. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 8 to 12 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. It changes no story, step, word, rule or number. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. A design agent who did not build the game judges the proud test from the pictures and writes `game/PROUD-PLAN.md`, which a builder then carries out without design decisions of its own. Before any release the main session plays the whole game by the release check (routes A to J in section 7 of `../../BACKLOG-4-6-SHARED-PLAN.md`) and looks at the contact sheets before the full-size pictures.

## 11. The builder of the valley has four more duties

1. Write `valley/day.js` from the numbers in all seven briefs, and prove every "result that must come out" in every brief with `valley/day-check.mjs`, run by plain Node. List the results in `valley/README.md`. If a result does not come out with the numbers in a brief, change the numbers by the smallest amount that makes all of them come out, and write the change in `QUESTIONS.md`. That is tuning a number, not a design decision.
2. Deliver the seven postcards named in section 16 of the direction, and rework the valley until each is a picture to be proud of, before any level is started.
3. Give `valley/alive.js` an answer for every kind of thing the valley can draw, so that no level has anything dead in it.
4. Build the cards in `valley/cards.js` (the need card, the three kinds of paper, the three lamps, the source card) once, and show each in a sample picture at its smallest size with every word readable. A paper that can be opened carries the yellow rim and the small yellow tab of section 12 of the direction, and no paper lies on a large yellow ground.
5. Write the ledger `valley/discoveries.js` in the form of the discovery module's `README.md`, with `game: 'rescue-crew'`, `key: 'rescuecrew.discovery.v1'`, the fifteen events exactly as the five briefs give them (their points add up to 100), the `why` and `clue` sentences from `WORDS-WRITTEN.md`, and the fact card from the closing's brief. If the module warns about the ledger, write the warning in `QUESTIONS.md` and do not change the module.
6. Write `valley/click.js`, which marks what can be pressed, chooses the one next press and carries the instruct module's rule that nothing in the picture can be pressed while pages show.

## 12. The builder of the joined game has eight more duties

1. The valley map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Signboards that are not open are toys with no yellow, and answer a click with the soft note and a full sentence that says what to do first. The signboard of the first level that is not finished is the one next press.
4. **The beginning.** A new game shows the title screen and then the world map and the ride, as section 6 of the direction says, and the opening level starts no scene behind them. A game that is part-way through opens on the valley map. Prove both, and prove that the opening does not play twice.
5. **The corner and the row.** The valley map has the round globe button at the top left, which goes to the world map screen, and one row at the top right with "My discoveries", "Start a new game" and the music button, in that order. There is no menu, no drop-down list and no "AI Lab start page" button on the valley map. "Start a new game" clears the record, calls `disc.reset()` and the instruct module's `forget()`, and shows the title screen again.
6. **Discoveries.** Set the module up once with `discoveries(DISCOVERIES, { map, button, names, finished })` and call `disc.refresh()` each time the map is shown. Write `game/discoveries-check.mjs`. Prove with `?disc=none`, `?disc=75` and `?disc=all` that the book lists the right sentences, that no picture shows a number, and that the fact card turns face up only when three quarters of the rim is filled and the closing has been played.
7. **The end.** The closing's last button leads to the world map screen with `?from=resc`. Coming back into the game from there shows the valley map at night.
8. **The scripts.** `game/play.mjs` plays the whole game and is changed whenever a level's `play.mjs` is. `game/quiz-check.mjs --one-sheet` takes the four states of every question, with a record made for each form of each question and with a record in which a level was not played.

## 13. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the four counts; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md` and in `game/NEW-WORDS.md`; what you did not check; and the paths of the contact sheets.
