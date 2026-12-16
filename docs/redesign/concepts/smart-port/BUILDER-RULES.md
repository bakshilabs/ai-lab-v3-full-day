# Rules for every builder of Smart Port

> **Revised on 14 December 2026** to agree with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after these rules were first written. A builder who reads `DIRECTION.md`, these rules and the level's own brief builds to the new standard. If you still find a place where these documents and the update disagree, the update wins, and you note the place in your `QUESTIONS.md`.

Smart Port is game 10 of the AI Lab for children aged 8 to 12. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written. These rules began as the rule files of Sky Routes and Robot Farm, and they take in what the independent reviews of Sky Routes found and what the builds of games 4 to 6 taught.

Look and feel are part of the first build, not a later upgrade. A port can easily come out grey and flat. This one must come out as a bright toy box beside a living sea.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `port/README.md` once the port exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; and `../level-kit/README.md`.

Then read the README of each shared folder your level uses, because you call them and never copy or change them:

- `../pressable/README.md`, for the round corner button and the turning outline.
- `../instruct/README.md`, for instruction pages (`pages()`, `hold()`, `point()`, `ghost()`).
- `../discovery/README.md`, for discoveries (`glass()`, `found()`, `factCard()`, `discoveries()`).
- `../world/README.md`, for the title, the world map and the arrival. Only the builders of the opening and of the joined game need it.
- `../debrief/README.md`, for the Mission Debrief and Florence's questions. Only the builder of the closing needs it.

For how a level with its own steps is put together, sends its messages and offers trying again, look at one Sky Routes level, for example `../sky-routes/levels/1-pilot-licence/`. For how a level uses instruction pages, discoveries and the one next press, look at a Robot Farm level and at `../robot-farm/farm/click.js`. Then read both sections of `../sky-routes/REVIEW-played.md`, so that you know the faults a real player found there and do not repeat them, and sections 1 and 2 of `../city-streets/ALIVE-PLAN.md`, so that you know how a toy differs from a button.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says.
2. **You write no words for children.** Words for children and leaders are written by a Sonnet 5.5 writer, whose house rules are `tools/text/prompt.md`. Use every working word in your brief exactly as it is given, and do not invent, reword or shorten any. The sentences that the director already knows are missing are listed in `../WORDS-NEEDED.md` (seen from your level's folder: `../../WORDS-NEEDED.md`), each with a number. Where your level needs a sentence that neither your brief nor that list gives, add it to `NEW-WORDS.md` in the joined game's folder, `game/NEW-WORDS.md`, with its place and what it must say, leave the place empty or keep the working words, and carry on.
3. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it; do not do it.
4. Do not edit `port/`, `../level-kit/`, `../pressable/`, `../instruct/`, `../discovery/`, `../world/`, `../debrief/`, `DIRECTION.md`, any brief or any other level's folder. If a shared file has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
5. Build no ship, crane, box, slip, agent, person, animal, sound, tube or simulation of your own. They come from `port/`. Everything that happens to a box comes from `port/sim.js`.
6. Build no title screen, world map, menu, instruction pages, discovery meter, discovery book, fact card, debrief board or question sheet of your own. They come from the shared folders. Every discovery is given with `found(DISCOVERIES, '<id>', { at })` from the shared discovery module, with the ids in your brief and the ledger in `port/discoveries.js`.

## 3. The owner's rules

- **Florence is never wrong.** A mistake belongs to an agent, to a message between agents, or to a job that nobody owns, and Florence helps the child check it. Florence never proposes where a box goes, never books a crane, never guesses, never predicts how a run will go, and never says how sure she is.
- **Nothing says "trial" or "placeholder".** No corner label, start screen, closing screen or note anywhere carries such words.
- There is no budget, coin, score, star, mark out of ten, failable timer or way to lose.
- **The child never sees "points" or a number for discoveries.** The child sees discoveries in Florence's discovery glass and in the "My discoveries" book, and nothing else. No level, ending, word of praise or question reads how much has been discovered.
- **Mouse only, on laptop and computer screens.** Build and check at 1280 by 720 and at 1366 by 768. Do not build or check anything for phones or for touch. No instruction says "swipe" or "tap"; the words are "click", "drag" and "press".
- Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution", and "pollution", never "smoke".
- The child can go back and change a choice, and can look again at earlier tries, in every level. Earlier tries stay on show, repeats play at twice the speed, and Florence says so.
- **Yellow means it can be pressed.** The button yellow is used for things the child can press and for nothing else. No title, label, count, jacket, crane, lamp, stripe on the ground, flag or pennant is in that yellow or has the look of a button. Everything that can be pressed is yellow, raised and at least 56 pixels across.
- **Only the most likely next press has the turning outline.** Your brief names it for every step. Every other pressable thing stays still. Add no glow, sparkle, halo, yellow `drop-shadow`, glowing `box-shadow` or breathing light of your own to anything.
- **A thing that only tells has no pill, box, plate, outline or shadow.** Over the picture it is plain white words with a thin dark edge: `color: #fff; text-shadow: 0 2px 0 rgba(20,28,48,.85), 0 0 3px rgba(20,28,48,.7)`. Words on paper stay dark.
- **No menu.** A level's corner holds one round map button, made with `cornerButton()`. There is no drop-down list, no pill with the game's name and no corner label.
- **A notice never covers something that can be pressed.** Take a picture of every notice, card, bubble and discovery slip at the moment it appears, and check.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `port/alive.js`, and what is only alive feels like a toy and never looks like a button.
- **Evidence before marks, and never colour alone.** The child sees what happened, then reads a count of things, and only then sees a tick, a dash or a cross, each with its own shape. Red is not used. A thing that deserves another look wears the teal dashed ring.
- **A level with a moving clock offers "Pause".**
- Do not call any outside service for words. Put no model names in any file. Nothing a child does leaves the device, and no name is ever asked.

## 4. The rules of feel

1. **People and agents are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished. Where the camera is high, the spyglass carries the faces.
2. **The light is low or broken, and the picture has depth.** No flat noon, no picture that is mostly grey, at least five colours of box in any view of the yard, near things sharp and far things paler and bluer. The sea is never one flat colour.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click. Nothing has to be held down.
4. **Words never cover targets.** Words over the picture do not catch the mouse, they sit where the brief puts them, and none lies over a target, another word, a bubble or the band. Open one card or bubble at a time. Close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture never jumps when her words change.
7. **Florence's box is never empty**, in any step, wait or repeat. The one exception is a question screen in the closing, where the shared code puts all the reading on the question sheet.
8. **Florence's words and the counts always agree.** Make each result one object, and make every sentence, count, ring and mark from that one object. A sentence that says something went well must be impossible to show beside a count that says it did not.
9. **A click on the middle of a thing chooses that thing**, and a click that does nothing useful gets the soft note and one plain sentence from Florence, not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Moving things are believable.** Nothing passes through anything else. Cranes never pass each other on the rail. Carriers and lorries keep to lanes, drive on the left, queue behind what is in front and stop at barriers. Boats go round the quay, not through it, sit in the water, and the water does not show through a hull. A box is always on a ship, on a crane's wires, on a pad, on a carrier, in a row or on a lorry, and never floats. Everything touches what it stands on, and its shadow meets it. Turning takes the short way round. Check every run for this in pictures taken half a second apart.
12. **Faces are whole.** Both eyes and the mouth are on the front of the head or the screen, proud of its surface by at least 0.02 units, and are never hidden, doubled or flickering. No two surfaces share a place.
13. **A hand-off can be seen.** Whenever work passes from one agent to the next, a canister travels the tube between them, and the child can follow it with the eye.
14. **No camera ever ends inside a box, a crane's leg, a wall, a person or an agent**, for any choice the child can make. A change of scene is one eased move or one fade of about half a second, never a jump.
15. **Nothing is ever cut by the band or the edge** at 1280 by 720 or at 1366 by 768, and nothing needs a scroll or the mouse wheel.
16. **Fog and night are pictures, not darkness.** In the fog every target is plain at the moment it is needed. At night the picture is blue and readable and no part of it is black.

## 5. Instruction pages, discoveries and the next press

1. **Instructions are pages.** Build each run exactly as your brief lists it, with `pages()` from `../instruct/instruct.js`, passing the kit's `says`, `setTray` and `btn`, and the `seen` name your brief gives. The child moves with "Next" and "Back". A page marked "try" in your brief is a `tryIt` page: `ready()` looks at what the child really did, and `showMe()` plays the action with `ghost()`. A demonstration never counts as the child's own action, never changes the record and never makes a discovery.
2. **No sentence that a child needs is replaced by a timer.** Go through your level file for every place where words are put in the band or in a bubble, a wait follows, and new words replace them. If the first words tell the child what to do or what they are looking at, the place becomes a page or a `hold()`. If they only accompany something the child is watching, they may change with what happens, and the last of them is still on the screen with the result when the watching ends. Write the list of places you found, and what each became, in your `NOTES.md`.
3. **While pages show, nothing in the picture can be pressed** except the round map button, and on a `tryIt` page only the practice thing answers. `port/click.js` carries the rule from the instruction module's README; your own hit boxes give `false` from `can()` while `document.body.dataset.instruct` is `'on'`, and on a `tryIt` page every hit box but the practice thing does the same.
4. **The pointing ring** of `point()` must ring its target and stay wholly on the screen at both sizes. Take a picture of every page that points.
5. **Discoveries.** Call `glass(DISCOVERIES, { slip })` once when your page is built, with the `slip` your brief gives, and call `found()` at exactly the moments your brief gives, with `at` set to the thing the discovery is about. Do not put the discovery's sentence in Florence's band as well: the slip says it. Take a picture of each of your three awards at the moment it appears, and check that the slip, the ring and the flying dot cover nothing that can be pressed.
6. **The one next press.** Give the turning outline to the thing your brief names for the step and to nothing else, through `port/click.js`. While a free choice is open, nothing has it.
7. **Every step and every instruction page has an address.** `?at=<name>` opens it directly, with the names in your brief, so that one step can be pictured alone.

## 6. Rendering

Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`, unless the main session tells you that you are working on the owner's MacBook, in which case follow the instructions you are given for that machine: there the Mac's own safety check decides each command, and a builder who is refused stops without rewording the command and reports it. Do not install Playwright. Drawing in software is one or two pictures a second and other builders are rendering too, so take single pictures of single page loads with `?at=`, one browser at a time, and leave whole plays to the main session, which runs them on the MacBook. Take one test picture before any full run, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port number the direction gives you. Never kill a process you did not start. Never stop a run and delete its pictures: a new run goes to a new pictures folder.

Check every module file you write with `node --input-type=module --check < file`. A plain `--check` misses a name declared twice in a module.

## 7. Two scripts, and what each proves

**The play script is part of the level.** It is written with the level and kept up with it: whenever the level gains or changes a step, a page or a button, `play.mjs` is changed in the same piece of work, and you tell the builder of the joined game, whose `game/play.mjs` must change too. In games 4 to 6 the play scripts fell behind the build, and every whole play stopped until they were repaired. A level whose play script does not reach its end is not finished.

**`play.mjs` proves the story.** It plays the sample path in your brief from start to finish, saves a numbered 1280 by 720 picture of every step and every instruction page into `pictures/play/`, and prints every page error, the record, the discoveries made (from `window.discovery.got()`), and the counts: presses that only move the story on (at most 6), real decisions (at least 5, or what your brief says), the longest wait in seconds (at most 12, or what your brief says), the seconds to the first action after the last instruction page, and the presses on instruction pages. It also does these things:

1. At every result it checks that each figure in Florence's sentence equals the count that shows the same thing, and fails if they differ.
2. It leaves every instruction page showing for 30 seconds without touching the mouse and confirms that the words in the band have not changed. It presses the module's buttons by `[data-instruct="next"]`, `[data-instruct="back"]`, `[data-instruct="showme"]` and `[data-instruct="skip"]`, with `{ force: true }`.
3. On one page of each run it presses "Back" and then "Next", and on each `tryIt` page it once presses "Show me" and once does the action itself.
4. It plays the level a second time and confirms that the first page offers "Skip the instructions", that pressing it goes straight to play, and that no discovery is given twice.
5. It checks that exactly one thing carries the turning outline at each step your brief names one for, and that it is the thing named.

`--again` takes the try-again path; `--size 1366x768` changes the size; `--at` saves single pictures for checking.

**`mouse.mjs` proves the hand.** A level is not proved until a real mouse has played it. This script must not call any function of the game and must not press things in the picture by their words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.port.targets` for this purpose only) and then uses only the mouse: move, press, release, at pixel positions, with real pauses. It must do all of these and save a picture after each:

1. Play the level through once, carefully, by mouse alone, including every instruction page.
2. Play it carelessly: click during every animation, double-click every button, press "Back" on every instruction page, click every word, every count and the discovery glass, drop a dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never go dark, never show an empty box, never skip a step unseen, never give a discovery for clicking about, and never show words that are untrue.
3. For every drag, also do it as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved (two pictures half a second apart must differ at that place), and check that none of them changed a plug lamp, a signal flag, a slip, the clock or the tide.
6. Do the careful play again at 1366 by 768.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 8. Before you report

1. Run both scripts to the end with no page errors, or, where the main session runs whole plays for you, hand over the exact commands and say so.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`. For every scene that moves, the sheet shows three moments: its start, its middle and its end.
3. Open your own pictures and judge them honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written, and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be pressed? Does anything that only tells sit in a pill, a box or a plate? Does more than one thing carry the turning outline? Does any notice or word lie over a target? Does any number stand without its name? Does anything pass through anything else? Repair what does not match.
4. Go through your brief's "Finished when" list item by item, with a picture for each item.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the counts as numbers, the list of timed words from rule 5.2, and a real list of what is still weak. No template words.

## 9. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 10 or 11 would see them:

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheets and answer again as the next round. Keep going until all four are yes, for up to five rounds, and if you reach five, stop and report what still stands in the way. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit their places. It changes no story, step, word, rule or count. Do not say yes to end the work: every yes must be backed by a picture of the thing you are proud of.

Your yes is a first filter only. A Fable design agent who did not build the game judges the proud test from the contact sheets and writes `PROUD-PLAN.md`, and an independent reviewer then plays the joined game with the mouse, once straight through, once carelessly and once going back into levels from the port map. Their repairs are instructions.

## 10. The builder of the port has five more duties

1. Prove every "result that must come out" in every brief with `port/sim-check.mjs`, run by plain Node, and list the results in `port/README.md`. For Port Rush, run every combination of the six switches and the answers and check that the result object and Florence's sentence agree for each.
2. Deliver the seven postcards named in section 14 of the direction, and rework the port until each is a picture to be proud of, before any level is started. Send the fog postcard and the night postcard first.
3. Give `port/alive.js` an answer for every kind of thing the port can draw, so that no level has anything dead in it.
4. Write the ledger `port/discoveries.js` from the fifteen events in the briefs, in the form the discovery module's README gives: `game: 'smart-port'`, `key: 'smartport.discovery.v1'`, each event with its `id`, its `level` (1 to 5), its `points` (5, 5 and 10 in each level, 100 in all, never shown), its `kind`, its `why` and its `clue`, and the `card`. Use the working `why` words from the briefs; where `../WORDS-NEEDED.md` says a `why`, a `clue` or the card's title is still to be written, leave that word as an empty string and do not write one. The module warns in the console about each empty word; list those warnings in `port/README.md`. No other warning may show, and the game is not offered for release while any word is empty.
5. Write `port/click.js`, which marks what can be pressed, gives the turning outline to the one next press that a level names, and carries the `instructOff` rule from the instruction module's README.

## 11. The builder of the joined game has seven more duties

1. The port map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are made from the same record as the picture.
3. Berth boards that are not open answer a click with a full sentence that says what to do first.
4. The game page sets up the discovery module once with `discoveries(DISCOVERIES, { map, button, names, finished })`, calls `refresh()` each time the map is shown and `reset()` from "Start a new game". The "My discoveries" button stands first in the row at the top right. Nothing on the map marks a level as having something still to find: the book does that.
5. The round globe button on the port map goes to the world map screen, and the round map button in every level comes back to the port map, both at the same place and size as in games 1 to 6. A new game shows the title and the world map once, through the opening level; a game part-way through opens on the port map. When the closing ends, the game opens the world map screen.
6. `game/play.mjs` plays the whole game and is kept up with every level's own play script. `game/NEW-WORDS.md` collects every sentence a builder found missing. `game/quiz-check.mjs --one-sheet` runs the shared check of the question sheet.
7. The game passes the release check, routes A to J of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`, before it is offered for release.

## 12. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the counts; what the mouse script found; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md` and what you added to `game/NEW-WORDS.md`; what you did not check; and the paths of the contact sheets.
