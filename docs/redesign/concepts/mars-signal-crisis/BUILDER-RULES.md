# Rules for every builder of Mars Signal Crisis

Mars Signal Crisis is game 17 of the AI Lab for children aged 8 to 12. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written and make no design decisions of their own. The plan was revised on 22 December 2026 to the owner's instruction that Part 2's record is followed as written and that the one rule kept against it is that Florence is never wrong. These rules follow the rule files of Rocket Base and the games before it, and take in `docs/redesign/GAMES-7-12-UPDATE.md`, `docs/redesign/CLICKABLE-AND-CLUTTER.md` and the owner's answers on Part 2 of 22 December 2026.

The standard is the one the owner gave for the earlier games: the pictures and the experience must be immersive and stunning. Look and feel are part of the first build and not a later upgrade.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `ridge/README.md` once the shared place exists; the checklist at the end of `../../LESSONS-dynamic-and-linear.md`; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level, `../world/README.md` for the opening, the closing and the joined game, `../debrief/README.md` for the closing. Read the last section of `../../CLICKABLE-AND-CLUTTER.md`, section 6 of `../../BACKLOG-4-6-SHARED-PLAN.md`, and `../../part-2-audit/SHARED-SYSTEMS.md`, which says which of Part 2's shared parts exist. For how a level is put together, sends its messages and offers trying again, look at one finished level of Rocket Base, for example `../rocket-base/levels/2-shake-test/`, for its structure only: copy none of its look or its activity.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the writer's file gives it. You do not invent, reword or shorten any word that a child or a leader reads. Where you need a sentence that the writer's file does not hold, list it in `NEW-WORDS.md` in the game's `game` folder with its place and what it must say, leave the place empty, and carry on.
2. **Part 2's approved texts are used letter for letter**: the mission briefing, the badge title, the career sentence and the postcard. You do not shorten or improve them.
3. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words, the rules or the numbers, write that in `QUESTIONS.md` and report it; do not do it.
4. You do not edit `ridge/` (unless you are its builder), `../level-kit/`, `../pressable/`, `../world/`, `../instruct/`, `../discovery/`, `../debrief/`, any other shared module, `DIRECTION.md`, any brief or any other level's folder. If a shared part has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
5. You build no mast, dish, dome, person, rover, satellite, card, tape, bead, sound or model of your own. They come from `ridge/`. Every outcome comes from the model files in `ridge/`. Every discovery is one of the fifteen in `ridge/discoveries.js` and is made with the shared module's `found()`. The title, the Mars map and the arrival come from `../world/`, pages and held sentences from `../instruct/`, the Mission Debrief and the questions from `../debrief/`, the corner button and the turning outline from `../pressable/`.
6. **Where a brief names a shared part that does not exist yet**, you do exactly what section 10 says for that part: build the stand-in specified there, or stop. You build no other substitute.

## 3. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A mistake belongs to Old Echo, to a rover, to Canyon Mast, to a keeper or to the gate. Florence reads logs, lays evidence side by side and says plainly what a log does not show. She never says which order is false before the child has tested, never recommends a rail, a lever, a plan or a check, and never says how sure she is.
- **Part 2's record of game 17 is followed as written** (owner, 22 December 2026). The owner's earlier rules against timers, failing and asking again give way to it. There is still no budget, coin or star in this game, because the record has none.
- **Real time and failing.** Rover Rescue and Colony Blackout run in real time and have no "Pause". A round, a night or a dawn can be failed, exactly where its brief says, and is then tried again; the button that goes on appears after a passed try, or after the number of failed tries the brief gives. Work out all movement from the clock, so that a round takes the same time on every machine.
- **Discovery Points** are counted in code exactly as the ledger gives them (5, 5 and 10 in each mini-game), once each in one attempt at the mission. Part 2 says the meter is quiet and has no figures, so the child sees no number, fraction or total, and the acknowledgement of a discovery is the shared module's slip.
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

1. **Nobody is ever hurt.** No person rides a rover. A rover that reaches the hazard sinks in soft sand, stops and is towed; that is a failed round, and it is shown as stuck and never as wrecked. A service that fails is shown as the briefs say, with an emergency lamp lit and people in blankets with mugs, and is called a failure. Nothing crashes, burns or explodes. Faces show concern, puzzlement and relief, never fear.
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
9. In Rover Rescue, Colony Blackout and the final challenge, fail on purpose as many times as the brief allows and check that the button that goes on is absent until the brief says it appears, and that a passed try shows it at once.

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

### The first builder makes the shared place and its sample pictures

One builder makes `ridge/` and nothing else, in this order:

1. `layout.js` and the six model files (`net-model.js`, `rover-model.js`, `route-model.js`, `orders-model.js`, `night-model.js`, `rule-model.js`), and `model-check.mjs`, which proves every "result that must come out" in every brief by plain Node before anything is drawn. Where a result does not come out with the brief's numbers, the builder stops and reports it, because the numbers are the director's.
2. The place, the people, the machines, the beads, the cards, the sounds, `alive.js`, `click.js`, `record.js`, the ledger `discoveries.js` exactly as section 9 of the direction lists it, and `discoveries-check.mjs`.
3. **Thirteen sample pictures, each at 1280 by 720 and at 1366 by 768**, in `ridge/pictures/samples/`, with one contact sheet for each size:
   - nine postcards, one from each level's camera at that level's time with the people where the brief puts them: the yard at 14:20; the map table with faces round it; the chase buggy behind Pebble with the fork ahead; the plain at the blue sunset from the ridge edge; the order room desk at night; the night deck with the domes lit; the Big Dish at dawn; the empty plain of the creative activity; and the ridge map;
   - the console of Colony Blackout with its fifteen notches, to prove the spacing;
   - a real bead and a false bead side by side, and a real order card and a false one side by side, to prove they look the same;
   - the white striped warning lamp beside a yellow plate;
   - beams in the child's four colours against the night sky.
4. The pictures are judged by someone other than the builder, and the place is reworked until each is a picture to be proud of. **No level is started before that.** The four that matter most are the plain at the blue sunset, the night deck, the Big Dish at dawn and the map table.

### The levels, in this order

Each level has one builder, who starts from one test picture of its own camera and does not go on until it matches its sample picture. The levels may be built at the same time where the main session wishes, but if they are taken one after another the order is:

1. Signal Chase (level 1), because it proves the network, the tapes and the beads that every later level uses.
2. Relay Repair (level 3), which proves beams, field dishes and the wide plain.
3. Rover Rescue (level 2), which proves real time, the arrival ring and a failed round.
4. False Orders (level 4).
5. Colony Blackout (level 5).
6. The final challenge (level 6).
7. The opening (level 0), which needs the journey and the Mars map or its stand-in.
8. The creative activity (level 7).
9. The closing (level 8), which needs every record field and the reveal.
10. The joined game in `game/`.

### What to do where a shared part does not exist yet

- **The map of Mars (chapter 3 of `../world/`).** Stand-in: the game uses `titleBeat()` from the world module as it stands, and then goes straight to the ride with no map screen. The ridge map's corner button and the closing's last button go to `../../world/index.html?from=signal`, whatever that page then shows. The builder does not change the world module and does not draw a map of Mars.
- **The briefing card.** Stand-in: the approved briefing is the first instruction page of the opening, built with `pages()`, as the opening's brief says.
- **Read-aloud.** No stand-in. The builder leaves a clear space 44 pixels square at the left of Florence's words in the band and builds no speaker button.
- **The postcard and badge reveal.** Stand-in, built once by the closing's builder in `game/reveal.js` and used only until the shared rewards module exists: one screen over the morning yard, with nothing else pressable. It shows a postcard 560 pixels wide in the proportion 4 to 3, whose picture is rendered from this game's own scene as section 9 of the direction describes; under it the title "The World's Slowest Conversation"; beside it a round badge 160 pixels across with a dish drawn on it and the words "Communications Engineer"; and under the badge the career sentence, word for word. When the attempt that completed the mission made 75 or more Discovery Points, a round golden stamp 110 pixels across drops onto the postcard's top right corner in about one second, and the selected fact appears under the title, word for word. When it did not, neither appears and nothing is said. One yellow button at the right end of the band goes on. The golden stamp is not the button yellow and has no button look. The stand-in keeps what was earned under `marssignal.rewards.v1` and never takes a stamp away.
- **Discovery Points scoped to one attempt.** If the shared discovery module does not yet do this, the builder of the joined game calls `disc.reset()` when "Replay Mission" is confirmed, keeps the stamp once earned in `marssignal.rewards.v1`, and changes nothing in the module.
- **The creative-play frame.** Stand-in, built by the creative activity's builder inside its own level folder: Florence's one sentence of invitation; an undo button and a reset button with one confirming question, both small and still, at the right of the shelf; saving to `marssignal.creative.v1` after every change; and the exit button of the brief. Nothing more.
- **"Continue Creating", "Replay Mission" and "My Discoveries".** Stand-in, built by the builder of the joined game: when the record says the mission is complete, opening the game shows the title screen with these three yellow buttons in place of "Start". "Continue Creating" opens level 7 with the saved network, "Replay Mission" asks once and then begins a new attempt without touching the saved network or anything earned, and "My Discoveries" opens the shared discovery book with the badge and postcard from the reveal's stand-in beside it.
- **Anything else that is missing**: stop, and report it.

### The joined game

The builder of `game/` has these duties:

- the ridge map is made from the record every time it is shown and always shows each level's newest result and every mark listed under "What each choice changes" in the briefs; this is proved by changing each field of the record in turn and taking a picture before and after;
- Florence's words on the map are made from the same record as the picture;
- signboards that are not open answer a click with the writer's full sentence;
- the discovery glass shows the same rim on the map and in every level, and each discovery is made once only in one attempt;
- a new game begins with the title screen, with no level running behind it, and a child who comes back part-way lands on the ridge map;
- the corner and the row at the top right are exactly as section 7 of the direction says;
- the order of the ending is Part 2's: the final challenge records the mission as complete, then the creative activity, then the closing, then the Mars map;
- `game/play.mjs` plays the whole game from the title to the return to the Mars map, including one failed round in each of Rover Rescue, Colony Blackout and the final challenge, and is kept up with every level.

### Judging and release

The independent judge and the independent reviewer follow, as in section 9. The game is released only on the owner's word.

## 11. What you never do

You do not commit, push, publish, release or deploy. You do not open a pull request. You do not delete anything. You do not grant permissions or change settings. You do not write words for children. Your report is information for the main session and not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the counts; what the mouse script found; what you listed in `NEW-WORDS.md`; your proud-test answers and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
