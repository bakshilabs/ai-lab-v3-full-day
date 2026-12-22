# Rules for every builder of Mars Base

**`../mars-chapter/AGREEMENT.md` wins wherever this file differs from it.** It is the agreement of the six Mars games of 22 December 2026: one cast, one geography, the journeys between games, the map of Mars, the shared shell (the postcard, badge and stamp reveal, the three choices on a finished mission, the creative-play frame, attempts, clocks and gauges), the record keys and the ports. The names, places and ports in this file were changed that day to match it.

Mars Base is game 15 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written and make no design decisions. These rules are the rule files of Rocket Base and the games before it, with what `docs/redesign/GAMES-7-12-UPDATE.md` and `docs/redesign/FUTURE-UPDATES.md` record of the faults those games ended with.

These rules were revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`. The owner has said that the Mars games follow their Part 2 records as written and keep only "Florence is never wrong". Building starts when the main session says that the six Mars plans have been brought into agreement; the owner does not see the plan again first. Where `QUESTIONS-FOR-OWNER.md` still holds a question, build the director's recommendation, which is what the direction and the briefs describe.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `WORDS-NEEDED.md` for the items of your level; `hab/README.md` once the shared place exists; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level, `../world/README.md` for the opening, the closing and the joined game, and `../debrief/README.md` for the closing. Read the last section of `../../CLICKABLE-AND-CLUTTER.md`, all of `../../GAMES-7-12-UPDATE.md`, and the house rules the main session gives you.

## 2. The order of building

1. **The first builder makes the shared place,** `hab/`, and nothing else: the base inside and out in clear weather, in the storm and at night; the four people in indoor clothes and in suits, and Gerald; the rover with five seats; Keeper, Scoot and every machine, sensor, pipe and card; the hand tester; the three glass gauges (`gauges.js`) and the running clock (`clock.js`); the Chain's five pictures, the look inside a stage and the three marks; all six models with `model-check.mjs`; the ledger with `discoveries-check.mjs`; `alive.js`, `click.js` and the sounds.
2. **The same builder takes the nine sample pictures** of section 14 of the direction, each at 1280 by 720 and at 1366 by 768, which is eighteen pictures, into `hab/pictures/sample-<n>-<width>.png`, with one contact sheet of each size. They are: (1) the base view on Sol 1 at 16:40 with a teal stripe; (2) the Bunk Room at 07:10 with frost, breath and Idris in a blanket, from inside; (3) the Crawl Way with three glowing lines; (4) Keeper and its rack under the dome at noon; (5) the Common Room at supper by lamplight with all four people; (6) the base view in the storm with the three glass gauges showing 8, 6 and 3; (7) the power sensor outside at night with Scoot; (8) the base at dusk with the cave room lit, which is the postcard; (9) the rover in the storm with its lamps on and the crew in suits inside it. The main session judges them, and the builder reworks the place until they are approved. No level is started before that.
3. **Sensor Hunt alone** (level 1), as the standard for the other levels. It is judged from its contact sheets before the others begin.
4. **Then, one builder each and at the same time:** Data Pipes (2), Wrong Brain (3) and Fault Chase (4).
5. **Then Life-support Crisis (5),** and when its lost storm and its gauges have been judged, **One Cause (6),** which reuses the film of the lost storm and the gauges of level 5 exactly.
6. **Then, at the same time:** Mars Base Studio (7), and the opening (0) with the closing (8), by one builder, with the shared shell's `reveal()`.
7. **Last, the joined game** in `game/`, with the base view as its map, the shared shell's `finishedChoices()`, the round world button, the whole play script and the question check.

## 3. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the writer's file gives it. Do not invent, reword or shorten a word for the child. Where the writer's sentence has not arrived, leave the place empty, list it in `game/NEW-WORDS.md` with its number, and carry on. Working names in Part B of `WORDS-NEEDED.md` may be used as they stand until the writer replaces them.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. Changing a number by the smallest amount that makes every "result that must come out" come out is tuning, not a design decision, and is written down. If pride in the work would need a change to the story, the steps, the words or the rules, write that down and report it; do not do it.
3. Do not edit `hab/`, the shared modules, `DIRECTION.md`, any brief or any other level's folder. If the shared place has a fault that blocks you, work round it in your own folder, write it down and report it.
4. Build no room, person, machine, sensor, pipe, card, mark, sound or model of your own. Every outcome comes from a model file in `hab/`. Every discovery is one of the fifteen in `hab/discoveries.js` and is made with the shared module's `found()`. The title and the map come from `../world/`, pages and held sentences from `../instruct/`, the debrief and the questions from `../debrief/`, and the corner button and the turning outline from `../pressable/`.
5. **The shared parts of the Mars chapter** are built by two other builders before they are needed here (`../mars-chapter/AGREEMENT.md`, sections 4, 5 and 7). Build no stand-in for any of them. If one has not been delivered when you reach it, take your next duty and come back.
   - **The map of Mars:** it is in `../world/mars/`. The opening uses `titleBeat()`, `worldState('mbase')` and the arrival of `world/mars/arrive3.js`. The base view has the round world button at its top left, and it and "Finish" go to `../../world/mars/index.html?from=mbase`. Do not draw a map.
   - **The postcard reveal, the badge and the stamp:** call `reveal()` of `../mars-chapter/shell/rewards.js` and build no `game/reveal.js`. Hand it: the postcard's picture, which is sample picture 8 with the child's stripe and flag; the postcard's small line W260 as its title; the glad sentence W250; `badge.draw`, a picture of the Chain's five stages in a ring; the title "Systems Architect"; the approved career sentence; and the approved fact. The shell gives the layout, the stamp (an old-gold postmark in line, never the button yellow), "Skip", the reduced-motion form and the turning of the postcard. It writes `marsbase.rewards.v1`. Do not call `factCard()`.
   - **The three choices on a finished mission and the attempts:** call `finishedChoices()`, `gameRecord()`, `stampEarned()` and `newAttempt()` of the shared shell, and build no `game/finished.js`. The words "Continue Creating", "Replay Mission" and "My Discoveries" are the shell's and are exact.
   - **The creative-play frame:** Mars Base Studio calls `creativeFrame()` with the key `marsbase.studio.v1`.
   - **The gauges, the clock, "Pause" and the sounds of a failed try:** `hab/gauges.js` and `hab/clock.js` place and drive them as the direction says, and draw them with `gauge()`, `clock()`, `countdown()` and `lost()` of `../mars-chapter/shell/figures.js`, so that they look and sound as in the other five Mars games (agreement, section 6).
   - **Petrel and the child's mark:** draw Petrel from Mars Landing's place if it exists and otherwise from `petrel()` of `shell/far.js`; call `mark('mbase', { colour })` when the stripe is chosen.
   - **Read-aloud:** stop. Build nothing. Keep the round place of 44 pixels empty at the left of Florence's sentence in the band and beside the fact on the postcard's back, and say in `NOTES.md` where each is.
   - **The Passport and Game 0:** stop. Build nothing, and write nothing but `marsbase.rewards.v1`.
   - **Anything else that is missing** from a shared module: stop, write it in `QUESTIONS.md` and report it.

## 4. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** She does not run the base. A mistake, a gap or a narrow view belongs to a sensor, a pipe, a brain card in the wrong job, or a setting. Every sentence of hers about a figure says which instrument showed it.
- **The record is followed as written.** Life-support Crisis and the final challenge are played against a running clock and can be lost and tried again, and the child sees the figures that section 13 of the direction lists. Do not soften, slow or remove any of this, and do not add any figure, total or grade that the direction does not list. Discovery Points have no figure, because Part 2 keeps their meter without numbers.
- **The running clock** is `hab/clock.js`, worked out from the machine's time of day and never from the number of pictures drawn, so that a slow machine does not change the play. Wherever a clock runs or a film plays, "Pause" is at the left of Florence's band.
- Mouse only, on laptop screens of 1280 by 720 and 1366 by 768. Nothing is built, tested or adjusted for phones or for touch. No instruction says "swipe" or "tap". Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button, card or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check" and "plan". Nothing in this game burns, and nothing says "smoke".
- The child can try again without limit, and a lost storm or night is always followed by a button that tries it again with the child's marks kept. Earlier tries stay on show and can be shown again. Repeats play at twice the speed.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else: not for brass, torches, lamps, sunlight, dust, gold windows, the heat line or an alarm. Everything clickable is yellow and looks clickable. A thing that cannot be used yet is drawn plain or not at all.
- **Only the most likely next press has the turning outline,** and your brief names it for each step. No glow, halo or sparkles anywhere. A thing that only tells has no pill, box, outline or shadow. Words on the picture are white with a thin dark edge.
- **No menu.** A level's corner holds the one round map button, and nothing else stands along the top.
- **Instructions are pages** turned with "Next" and "Back". A page that asks the child to try something offers "Show me". A sentence that must be read is held until "Next". A child who comes back is offered "Skip the instructions".
- **A notice never covers a pressable thing.** The top left 220 by 80 pixels of every picture is kept clear for the discovery slip. Take a picture of every slip, bubble, card and strip at the moment it appears.
- **Review and recovery.** The child can look again at earlier tries and can go back and change a choice, and going back never takes anything away.
- **Everything responds,** through `hab/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Nothing on any screen says "trial" or "placeholder". Do not call any outside service for words. Put no model names in any file.

## 5. Rules that belong to this game

1. **The base can be lost, and nobody is ever hurt.** A room in trouble shows frost, breath, a yawn, a puddle, a drooping fern or darkness. When a gauge reaches 0, the crew put on their suits and go to the rover, where they are seen safe, lit and warm. Nobody gasps, shivers violently, falls, cries or looks afraid in any picture.
2. **Every figure has an owner.** A figure on the screen is always on or beside the instrument that shows it. A sensor has a square window; the tester has a round dial; a glass tube has marks. No figure floats in the air without its instrument.
3. **The look inside a stage is always two panes,** what went in on the left and what came out on the right, with an arrow between them, drawn by `hab/chain.js` and nowhere else.
4. **The three marks differ in shape:** a teal circle with a dot for healthy, a red-orange triangle for a fault, a small spanner for mended. A system is told by its shape as well as its colour: a triangle for heat, a drop for water, a ring for air, a star for power.
5. **An alarm is three things together:** the slowly turning red-orange lamp with black stripes, the triangle with the exclamation mark beside the thing concerned, and the two-note chime. It is never yellow and never a siren.
6. **Storm and night scenes are amber or blue and readable.** Take a picture of the darkest moment of your level and check that every label, every face and the floor can be made out.
7. **Indoors is the warmest thing in every picture,** and a room the child has mended is more inviting than it was before.
8. **Machines move believably.** Scoot rolls on the floor and through doors, never through a wall or a person. A lit shape stays inside its pipe. A person who repairs something walks to it.
9. **The chord of the base is kept true.** Each system's note sounds only while that system runs, in every level, so that what the child hears always agrees with what the child sees.
10. **Nobody and nothing is blamed.** No film shows Scoot, Keeper or a brain card as foolish, broken or sorry, and nobody scolds Idris.

## 6. The rules of feel that the earlier games taught

1. **People are close.** Meet the sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The camera never moves while the child holds or drags anything,** and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
3. **Labels never cover targets.** Open one bubble, one card and one slip at a time. Close an old note when a new step begins.
4. **The button that moves the story on lives at the right end of the band** and nowhere else. No new button appears within half a second at the place of the one just pressed.
5. **The picture keeps its size.** Florence's band always has room for three lines.
6. **Florence's band is never empty,** in any step, wait, cut, ride or repeat, and from the first moment of any arrival on a map.
7. **Florence's words and what is shown always agree.** Make each result one object, and make every sentence, strip, figure, mark and film from that one object. Use the writer's whole sentence for each case.
8. **A click on the middle of a thing chooses that thing,** and a click or a drop that misses gets a kind word, not silence.
9. **The first result is recorded when the first test ends,** once, and is never replaced.
10. **Evidence first.** The child sees what happened in the room, then reads a sentence, and only then sees a tick, a dash or a cross.
11. **Nothing is ever cut by the band or the edge** at either size, and nothing needs a scroll.
12. **Nothing of a level runs before it is shown.** A level file does not start its scene behind the title screen, the map or another level.
13. **A thing that can be clicked on the map can really be clicked from the map's camera.** Check every plate and every toy of the base view by a click on its middle. This fault ended Smart Port.

## 7. Rendering and checking

Use the pre-installed Playwright Chromium and do not install it. In the cloud container, drawing is in software at one or two pictures a second: take single pictures of single page loads with `?at=`, one browser at a time, with generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Take one test picture before any round of pictures. Whole plays of the game are run only by the main session. Do not stop a run and delete its pictures; a new run goes to a new pictures folder. Never stop a process you did not start. Check every module file with `node --input-type=module --check < file`.

## 8. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** When the level gains or loses a step, a page or a button, `play.mjs` and the game's `game/play.mjs` are changed in the same piece of work. It plays the sample paths in your brief from start to finish, saves a numbered picture of every step, prints every page error, the record, the discoveries made and the counts in your brief. On every page and every held sentence it waits 30 seconds without the mouse and confirms that the words have not changed. It takes a picture of each discovery's slip at the moment it appears and confirms that the slip covers nothing pressable. At every result it checks that each figure in Florence's sentence equals the figure on the instrument that shows the same thing.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It finds each target on the screen (the level may publish its targets' screen positions on `window.hab.targets` for this purpose only) and uses only the mouse. It plays the level once carefully; once carelessly, clicking during every film, double-clicking every button, clicking every label, dropping every dragged thing outside every target and pressing the story button the moment it appears; does every drag also as a click and a click; clicks the dead middle of every target; hovers over at least ten toys and checks that each moved; plays carefully again at 1366 by 768; comes back and uses "Skip the instructions"; and uses "Show me" on the page to try. The level must never stick, show an empty band, skip a step unseen, make a discovery twice or show words that are untrue.

## 9. Before you report

1. Run both scripts to the end with no page errors, and make one contact sheet of each.
2. Open your own pictures and judge them against the brief. Is every word whole? Is the camera as written and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does more than one thing have the turning outline? Does any label that only tells have a pill, a box or an outline? Is any slip, bubble or card over a target? Is the darkest picture readable? Does any picture show "points" or a figure for discoveries? Does every gauge's figure equal the model's at that second? Repair what does not match.
3. Go through your brief's "Finished when" list item by item, with a picture for each.
4. Write `NOTES.md`: how to run the level, what was checked and what was not, the counts as numbers, and a real list of what is still weak.
5. Answer the four questions of the proud test in `NOTES.md`, looking at your contact sheets as a child of 10 would: is the level long enough, does it need more activities or scenes, are you proud of it, and are you impressed by the experience a child will have? Your yes is a first filter only. A design agent who did not build the game judges the proud test from the pictures and writes the plan of repairs, and the main session looks at the contact sheets before anything is accepted.

## 10. The builder of the shared place has five more duties

1. Prove every "result that must come out" in every brief with `hab/model-check.mjs`, run by plain Node, and list the results in `hab/README.md`. This includes the timed runs of the storm and the night in the "Finished when" lists of levels 5 and 6.
2. Deliver the nine sample pictures at both sizes and rework the place until each is a picture to be proud of. The Bunk Room in the cold morning, the Common Room at supper by lamplight, the base in the storm, the base at dusk with the cave room lit and the rover in the storm are the five that matter most.
3. Give `hab/alive.js` an answer for every kind of thing the place can draw.
4. Write the ledger exactly as section 9 of the direction lists it, in the form of `../discovery/README.md`, with the writer's sentences, and write `hab/discoveries-check.mjs`.
5. Write `hab/click.js`, which marks what can be pressed and chooses the one next press for the turning outline, so that no level builds its own.

## 11. The builder of the joined game has seven more duties

1. The base view is made from the record every time it is shown and shows each level's newest mark. Prove it by changing each level's field in turn and taking a picture before and after.
2. Florence's words on the base view are made from the same record as the picture.
3. A plate that is not open is not drawn, and only the next level's plate has the turning outline.
4. The discovery glass shows the same rim in the base view and in every level, has no figure, and makes each discovery once only across going back into levels. It is hidden in the studio and on the question sheets.
5. A new game begins with the title screen, and no level's scene starts behind it. A child who comes back part-way lands on the base view. "Start a new game" clears the record and the instruction module's memory and does not clear the studio's habitat.
6. `game/play.mjs` plays the whole game from the title to the return to the map and is kept up with every level. `game/quiz-check.mjs --one-sheet` runs the shared check on every form of every question.

7. Build `game/finished.js` as section 6 of the direction gives it, and prove with pictures that "Replay Mission" keeps the badge, the postcard, an earned stamp and the studio's habitat, and that a level cannot be reached past a storm that has not been survived.

## 12. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You delete nothing. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list, with the paths of the proof pictures at both sizes; the counts; what the mouse script found; what you listed in `NEW-WORDS.md`; your four answers to the proud test; what is in `QUESTIONS.md`; and what you did not check.
