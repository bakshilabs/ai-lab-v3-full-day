# Rules for every builder of Mars Signal Crisis

Mars Signal Crisis is game 17 of the AI Lab for children aged 8 to 12. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written and make no design decisions of their own. These rules follow the rule files of Rocket Base and the games before it, and take in `docs/redesign/GAMES-7-12-UPDATE.md`, `docs/redesign/CLICKABLE-AND-CLUTTER.md` and the owner's answers on Part 2 of 22 December 2026.

The standard is the one the owner gave for the earlier games: the pictures and the experience must be immersive and stunning. Look and feel are part of the first build and not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `ridge/README.md` once the shared place exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level, `../world/README.md` for the opening, the closing and the joined game, `../debrief/README.md` for the closing. Read the last section of `../../CLICKABLE-AND-CLUTTER.md`, section 6 of `../../BACKLOG-4-6-SHARED-PLAN.md`, and `../../part-2-audit/SHARED-SYSTEMS.md`, which says which of Part 2's shared parts exist. For how a level is put together, sends its messages and offers trying again, look at one finished level of Rocket Base, for example `../rocket-base/levels/2-shake-test/`, for its structure only: copy none of its look or its activity.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the writer's file gives it. You do not invent, reword or shorten any word that a child or a leader reads. Where you need a sentence that the writer's file does not hold, list it in `NEW-WORDS.md` in the game's `game` folder with its place and what it must say, leave the place empty, and carry on.
2. **Part 2's approved texts are used letter for letter**: the mission briefing, the badge title, the career sentence and the postcard. You do not shorten or improve them.
3. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words, the rules or the numbers, write that in `QUESTIONS.md` and report it; do not do it.
4. You do not edit `ridge/` (unless you are its builder), `../level-kit/`, `../pressable/`, `../world/`, `../instruct/`, `../discovery/`, `../debrief/`, any other shared module, `DIRECTION.md`, any brief or any other level's folder. If a shared part has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
5. You build no mast, dish, dome, person, rover, satellite, card, tape, bead, sound or model of your own. They come from `ridge/`. Every outcome comes from the model files in `ridge/`. Every discovery is one of the fifteen in `ridge/discoveries.js` and is made with the shared module's `found()`. The title, the Mars map and the arrival come from `../world/`, pages and held sentences from `../instruct/`, the Mission Debrief and the questions from `../debrief/`, the corner button and the turning outline from `../pressable/`.
6. **Where a brief names a shared part that Part 2's stage 2 has not yet built** (the briefing card, the read-aloud button, the creative shell, the rewards module, chapter 3 of the world module), you do what the brief says to do meanwhile, build no substitute of your own, and say so in `QUESTIONS.md`. The builder of the creative activity does not start until the creative shell exists.

## 3. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A mistake belongs to Old Echo, to a rover, to Canyon Mast, to a keeper or to the gate. Florence reads logs, lays evidence side by side and says plainly what a log does not show. She never says which order is false before the child has tested, never recommends a rail, a lever, a plan or a check, and never says how sure she is.
- There is no budget, coin, score, star, mark out of ten, failable timer or way to lose. The child never sees or hears "points", a number, a fraction or a total for discoveries.
- **No clock can run out on the child.** Wherever something moves on a clock (Rover Rescue and Colony Blackout), the small "Pause" button stands at the left of Florence's words, pausing costs nothing, and the worst that the clock can bring is a rover that stops itself or a dome on its backup.
- Mouse only, on laptop and computer screens of 1280 by 720 and 1366 by 768. Do not build, test or adjust anything for phones or for touch. No instruction says "swipe" or "tap". The word is "click". Every clock a child reads shows figures.
- Plain British English in full sentences. Words are never cut, covered or shortened to fit: make the sign, card, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution". Say "pollution" and never "smoke"; what blows across Mars in this game is dust.
- The child can look, change and test again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. Everything clickable is yellow or stands on a yellow plate or ring, and looks clickable. A button that cannot be used yet is grey and flat.
- **Only the most likely next press has the turning outline**, and your brief names it for each step. Where the brief says that nothing has it, nothing has it. No glow, halo or sparkles round anything that waits. A thing that only tells has no pill, box, outline or shadow, and words on the picture are white with a thin dark edge.
- **No menu.** A level's corner holds the one round map button, and nothing else stands in the top strip except a slip while it shows.
- **Instructions are pages** turned with "Next" and "Back". No sentence that a child needs is replaced by a timer. A page that asks the child to try something offers "Show me". A child who comes back is offered "Skip the instructions".
- **A notice never covers a pressable thing.** Take a picture of every slip, bubble, card, strip and sheet at the moment it appears.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `ridge/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Nothing on any screen says "trial" or "placeholder". Do not call any outside service for words. Put no model names in any file.

## 4. Rules that belong to this game

1. **Nobody is ever in danger.** No person rides a rover. A rover that goes wrong stops itself and is towed. A dome that loses a service rests on a backup that lasts until morning, with a warm lamp lit and people in blankets with mugs. Nothing crashes, breaks, burns or alarms. Faces show concern, puzzlement and relief, never fear.
2. **There is no villain.** Old Echo is an old machine doing what it was built to do, drawn worn and a little sad, never wicked. No picture, sound or word suggests an attacker, a hacker, a break-in, a virus or a password. Nothing in the game shows how to get round a check.
3. **A false message looks exactly like a true one.** A false bead has the same colour, size, speed and sound as a real one until it has been checked; only then does a real one gain its ring and a false one go hollow. A false order card has the same crest, type and layout as a real one. If a child could tell them apart by looking, the level has failed. The one extra clue allowed is Old Echo's three faint notes, at the loudness the briefs give.
4. **A warning is white with black stripes, a triangle and the two-note chime.** It is never yellow, amber or orange. The urgent band on a card is dark red with white letters.
5. **Mars is butterscotch, rust and rose, and never the button yellow.** Check the sky, the dust, every lamp, the sunrise and the salad crate against the button yellow on the same screen. The child's four colours are sky blue, rose pink, leaf green and violet. Teal belongs to the shared modules' pointing rings and to the two checking clips.
6. **The night is blue and readable.** In Relay Repair, False Orders, Colony Blackout and the final challenge, every face, label, card and control is readable in the darkest picture of the level; you take that picture and judge it.
7. **The child never writes a message.** There is no typing anywhere, no open chat, and no message made of the child's own words. The child's messages are their colour and their three shapes.
8. **A message is a bead that can be followed with the eye.** No more than two beads that matter travel at once, each has a plain start and a plain end, and its pings rise along its route.
9. **The delay to Earth is 20 minutes each way** wherever it is shown, and it is shown with two digital clocks.
10. **The six model files decide everything.** No level works out a route, an arrival, a result or a mark for itself. Each result is one object, and every sentence, strip, sheet, lamp and mark is made from that one object.
11. **The people are Noor, Rafi, Mei and Dr Ilse, and Mop is the clown.** Mop never gives information.

## 5. The rules of feel

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The picture has depth.** Near things are sharp, far things are paler, and outdoors there is always a horizon.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Labels do not catch the mouse. One bubble and one card are open at a time.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, and it is never empty.
7. **A click on the middle of a thing chooses that thing**, and a click or a drop that misses gets a kind sentence from Florence, from the writer's file, and never silence.
8. **The first result is recorded when the first test ends**, once, and is never replaced.
9. **Evidence first.** The child sees what happened in the place, then reads the sentence, and only then sees a tick, a dash or a cross. A mark is always a shape and never colour alone.
10. **Nothing is cut by the band or the edge** at either size, and nothing needs a scroll or the mouse wheel.
11. **Nothing of a level runs before it is shown.**
12. **The coordinates in the briefs are for 1280 by 720.** At 1366 by 768 the same arrangement is scaled and re-centred, and you prove with pictures that nothing pressable is smaller than 56 pixels or closer than 64 pixels to another, centre to centre.

## 6. Rendering

Use the pre-installed Playwright Chromium and do not install Playwright. In the cloud container launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow. Take one test picture before any full run, never run two renders of your own at once, use generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Use the port the direction gives you. Never stop a process you did not start. Delete nothing: write each new run to a new pictures folder.

## 7. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** It plays the sample path in your brief from start to finish and its `--again` path, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, and prints every page error, the record, the discoveries made and the counts. It is kept up with the level: when the level gains or loses a step, the script changes in the same piece of work. A level whose play script does not run to the end is not finished.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It finds where each target is on the screen (the level may publish positions on `window.ridge.targets` for this purpose only) and then uses only the mouse. It must do all of these and save a picture after each:

1. Play the level through once, carefully.
2. Play it carelessly: click during every animation, double-click every button, click every label, drop every dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen, never make a discovery twice and never show words that are untrue.
3. Do every drag also as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved.
6. Do the careful play again at 1366 by 768.
7. Come back a second time, press "Skip the instructions", and check that play starts at once.
8. On the page that asks the child to try, press "Show me" without doing the thing, and check that "Next" then appears.
9. Where the level has "Pause", press it while a rover or a bead is moving, wait ten seconds, check that nothing moved, and carry on.

If the level came through any of these only because the script waited for the right moment, it has not passed.

## 8. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief. Is every word whole? Are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does more than one thing have the turning outline? Does anything that only tells have a pill or a box? Is any slip, bubble, card or strip over a target? Is the darkest picture readable? Can a false bead or card be told from a real one by its look?
4. Take the pictures that your brief lists under "What a builder must picture to prove it".
5. Go through your brief's "Finished when" list item by item, with a picture for each item.
6. Write `NOTES.md`: how to run the level, what was checked and what was not, the counts as numbers, every place where words wait for "Next", and a real list of what is still weak.

## 9. The proud test

When all of that passes, answer four questions in `NOTES.md` under the heading "The proud test, round N", looking at your contact sheets as a child of 10 would: Is the level long enough? Does it need more activities or scenes? Are you proud of your work? Are you impressed by the experience a child will have? If any answer is not a plain yes, write down what stands in the way, repair it within the brief, run both scripts again and answer again, for up to the number of rounds the main session gives you. A round improves how the brief is carried out and changes no story, step, word, rule or number.

Your yes is a first filter only. A design agent who did not build the game judges it from the contact sheets and writes `PROUD-PLAN.md` in the game's `game` folder, and an independent reviewer plays the joined game with the mouse. Their repairs are instructions. The main session looks at the contact sheets before anything is accepted.

## 10. The order of building

1. **Chapter 3 of the shared world module** is added by that module's own builder, with the Mars map and an id for each Mars game. Nobody on this game changes the module.
2. **The shared place `ridge/` is built first, by one builder, and judged before any level is started.** That builder:
   - writes `layout.js` and the six model files, and proves every "result that must come out" in every brief with `ridge/model-check.mjs`, run by plain Node, before drawing anything; where a result does not come out, the builder stops and reports it, because the numbers are the director's;
   - builds the place, the people, the machines, the beads, the cards and the sounds;
   - delivers the nine postcards named in section 14 of the direction, at both sizes: one from each level's camera at that level's time with the people where the brief puts them, and the ridge map. They are judged by someone other than the builder, and the place is reworked until each is a picture to be proud of. The four that matter most are the plain at the blue sunset, the night deck with the domes lit, the Big Dish at dawn and the map table with faces round it;
   - delivers one more test picture for each of these, because each is a risk named in a brief: the console of Colony Blackout with its fifteen notches at 1280 by 720; a real bead and a false bead side by side; the warning lamp beside a yellow plate; the four child colours as beams against the night;
   - gives `ridge/alive.js` an answer for every kind of thing the place can draw;
   - writes the ledger `ridge/discoveries.js` exactly as section 9 of the direction lists it, with the writer's sentences, and `ridge/discoveries-check.mjs`;
   - writes `ridge/click.js`, which marks what can be pressed and chooses the one next press for the turning outline, and `ridge/record.js`.
3. **The levels** are then built, one builder each, in any order and at the same time if the main session wishes: the opening, the five mini-games and the final challenge. Each builder starts from one test picture of its own camera and does not go on until that picture matches its postcard.
4. **The creative activity** is built when the shared creative shell exists, and **the closing** when the shared rewards module exists or the main session says to build it with what there is.
5. **The joined game** in `game/` is built last, by one builder, who has these duties:
   - the ridge map is made from the record every time it is shown and always shows each level's newest result and every mark listed under "What each choice changes" in the briefs; this is proved by changing each field of the record in turn and taking a picture before and after;
   - Florence's words on the map are made from the same record as the picture;
   - signboards that are not open answer a click with the writer's full sentence;
   - the discovery glass shows the same rim on the map and in every level, and each discovery is made once only across going back into levels;
   - a new game begins with the title screen and the Mars map from `../world/`, with no level running behind them, and a child who comes back part-way lands on the ridge map;
   - the corner and the row at the top right are exactly as section 7 of the direction says;
   - the order of the ending is Part 2's: the final challenge records the mission as complete, then the creative activity, then the closing, then the Mars map with `?from=signal`;
   - `game/play.mjs` plays the whole game from the title to the return to the Mars map and is kept up with every level, and `game/quiz-check.mjs --one-sheet` runs the shared check on every form of every question.
6. **Judging and release.** The independent judge and the independent reviewer follow, as in section 9. The game is released only on the owner's word and only after it passes the release check of section 7 of `../../BACKLOG-4-6-SHARED-PLAN.md`.

## 11. What you never do

You do not commit, push, publish, release or deploy. You do not open a pull request. You do not delete anything. You do not grant permissions or change settings. You do not write words for children. Your report is information for the main session and not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the counts; what the mouse script found; what you listed in `NEW-WORDS.md`; your proud-test answers and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
