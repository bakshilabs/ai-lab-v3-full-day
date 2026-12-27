# Rules for every builder of Community Planners

Community Planners is a game of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written and make no design decisions. These rules are the rule files of the earlier games, with what `docs/redesign/GAMES-7-12-UPDATE.md` and `docs/redesign/FUTURE-UPDATES.md` record of the faults those games ended with.

The owner said on 22 December 2026 that this game follows Part 2's record of its game 1 as written, keeping one earlier rule only: Florence is never wrong. So this game has a budget, a badge, a postcard and a stamp, which the earlier games do not. Building starts from this plan. The main session starts each builder and says which piece of work is theirs.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `WORDS-NEEDED.md` for the items of your level; `yard/README.md` once the shared place exists; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/` and `../discovery/` for every level, `../world/` for the opening, the closing and the joined game, and `../debrief/` for the closing. Read the last section of `../../CLICKABLE-AND-CLUTTER.md`, all of `../../GAMES-7-12-UPDATE.md`, and the house rules the main session gives you.

## 2. The order of building

1. **The shared place first, by one builder.** That builder makes `yard/` and nothing else:
   - the site as found and as built from any record, with the soft ground, the sloping plots and their walls, the bank, the Top Yard, the Square, the hut and its deck;
   - Greta, the five neighbours, the twins and the twelve families, each with the three ways of standing;
   - every building and piece once, drawn at table size and at full size from the same description;
   - the coins, the price tags and the tin (`coins.js`), exactly as section 4 of the direction says;
   - the four seasons, the dusk and the evening light;
   - the ride (`ride.js`);
   - the five model files and `model-check.mjs`;
   - the ledger (`discoveries.js`) and `discoveries-check.mjs`;
   - `alive.js`, `click.js` and the sounds;
   - `README.md`, which lists every function a level may call.
2. **One test picture, then the eight sample pictures.** The first picture of all is sample picture 1, the grey yard from the deck, at 1280 by 720. The builder looks at it, repairs it, and only then takes the eight sample pictures of section 14 of the direction, each at 1280 by 720 and at 1366 by 768: sixteen pictures in `yard/pictures/samples/`, named `1-grey-yard-1280.png` and so on, and one contact sheet of each size. The main session judges them, and the builder reworks the place until they are approved. No level is started before that.
3. **One proof picture for the world map,** which is not one of the eight and holds nothing up: a page in `yard/` that calls the shared `buildWorld()` unchanged and lays a pale marker over the plot and lane that section 6 of the direction recommends, so that whoever later adds the town can see that the land is free.
4. **Level 1 alone,** as the standard for the others. It is judged from its contact sheets before the others begin.
5. **The other levels,** one builder each: level 2; level 3; level 4; level 5; level 6; and the opening with the closing, whose builder also writes `game/reward.js`. They may be built at the same time, because each works from ready-made records.
6. **The joined game** in `game/`, last: the deck view as the map, `finished.js`, `my-discoveries.js`, the whole play script and the question check.

## 3. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the writer's file gives it. Do not invent, reword or shorten a word for the child. Where the writer's sentence has not arrived, leave the place empty, list it in `game/NEW-WORDS.md` with its number, and carry on. The working names in Part B of `WORDS-NEEDED.md` may be used as they stand until the writer replaces them.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. Changing a position by a few pixels so that nothing covers anything, or a threshold by the smallest amount that makes every "result that must come out" come out, is tuning and is written down. If pride in the work would need a change to the story, the steps, the words or the rules, write that down and report it; do not do it.
3. Do not edit `yard/`, the shared modules, `DIRECTION.md`, any brief or any other level's folder. Adding this game to the world map and the start page is not your work.
4. Build no person, building, piece, coin, price, sound or rule of your own. Every outcome and every price comes from a model file in `yard/`. Every coin, tag and tin is drawn by `yard/coins.js`. Every discovery is one of the twelve in `yard/discoveries.js` and is made with the shared module's `found()`.
5. **Where a shared part that Part 2 asks for does not exist yet, do exactly this and nothing more.**

| The part | What the builder does |
|---|---|
| The reveal of the postcard, the badge and the Discovery Stamp | The builder of the closing builds the stand-in `game/reward.js`, exactly as the closing brief's section "The reward, exactly" says. Nobody else draws a postcard, a badge or a stamp. |
| The Explorer Passport | The builder of the joined game builds the stand-in `game/my-discoveries.js`, exactly as section 9b of the direction says. |
| The three choices on a finished mission, and a shared creative frame | The builder of the joined game builds the stand-in `game/finished.js`, exactly as section 9b of the direction says. Level 6 needs no frame beyond its own brief. |
| The thirteenth place on the world map and the start page card | Build nothing and change no shared file. The opening goes from the title straight to the ride, as section 6 of the direction says. |
| Attempts in the discovery module | Use the module as it is: "Replay Mission" calls its `reset()` and clears the keys that section 8 of the direction marks. Keep `planners.rewards.v1` and `planners.dream.v1`. |
| The discovery book and the fact card of the shared module | Do not use them. Never call `factCard()`, `book()` or `refresh()`, and give `discoveries()` no `map` element. |
| Read-aloud and Game 0 | Build nothing. Keep the speaker button's place empty where a brief names it. |

   **Stop and report, and do not work round it,** if any of these is true: the shared discovery module refuses an event of 15 points or a ledger whose events are 5, 5 and 15; `discoveries()` cannot be set up without adding its own "My discoveries" button or showing its fact card; the shared debrief module cannot show a question with two pictures as evidence; or a stand-in would need a change to a shared file.

## 4. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** She draws a plan for the goal she was given and says which goal that was. She shows on every proposal everyone it touches. No film, sentence or picture shows her proposal failing at what it was asked to do.
- **There is a budget, as the record says, and it is only ever coins that can be seen.** Coins, prices and the tin appear in levels 1, 2 and 3 exactly as the direction and the briefs say, and nowhere else. The tin never goes below nothing, nothing is owed, and no sentence or mark praises saving or blames spending. There is still no score, no star, no failing timer and no way to lose. The child never sees or hears "points", a figure or a total for discoveries.
- **No clock can run out.** Every film has "Pause" at the left of the tray. Nothing is timed against the child. Clocks in the scene show the time in figures.
- Mouse only, on laptop screens of 1280 by 720 and 1366 by 768. Nothing is built, tested or adjusted for phones or for touch. No instruction says "swipe" or "tap".
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button, card or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Say "check", "plan" and "pollution".
- **The badge, the postcard and the stamp** are shown only by `game/reward.js` and `game/my-discoveries.js`. A child who has not earned the stamp never sees an empty place for it, a padlock or a word about it. What was earned is never taken away.
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed. A plan can always be kept, even with somebody not happy, and can always be changed later from the map.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else: not for sunlight, lamps, autumn leaves, sand, a lorry, a hard hat, a door, a coin, a badge or a stamp. A thing that cannot be used yet is drawn plain or not at all.
- **Only the most likely next press has the turning outline,** and your brief names it for each step. No glow, halo or sparkles anywhere. A thing that only tells has no pill, box, outline or shadow. Words on the picture are white with a thin dark edge; words on paper are dark.
- **No menu.** A level's corner holds the one round map button, and nothing else stands along the top.
- **Instructions are pages** turned with "Next" and "Back". A page that asks the child to try something offers "Show me". A sentence that must be read is held until "Next". A child who comes back is offered "Skip the instructions".
- **A notice never covers a pressable thing.** The top left 220 by 80 pixels of every picture is kept clear for the discovery slip. Take a picture of every slip, bubble, card and sheet at the moment it appears.
- **Everything responds,** through `yard/alive.js`, and what is only alive feels like a toy and never looks like a button.
- Nothing on any screen says "trial" or "placeholder". Do not call any outside service for words. Put no model names in any file.

## 5. Rules that belong to this game

1. **The eco choice is always the most inviting thing in the picture.** The grey yard, the solid wall, the cars on the pavement, the overflowing bins, the lorry and the town's line are plain and dull. Every green, timber, planted or shared thing is warmer and brighter. Nothing harmful ever gets a pleasing animation.
2. **A neighbour's state is shown three ways, in this order:** what they do in the scene, then a whole sentence, then a tick, a dash or a cross. It must read with the colours taken away. A neighbour who is not happy is never angry, never cries and never blames anybody.
3. **Faces are close.** Meet the sizes in your brief. If a neighbour's face cannot be read, the picture is not finished; bring the people nearer rather than widen the view.
4. **Nobody is ever in danger.** A lorry never comes near a person. No child crosses the Port Road except on a crossing the child built. Nobody goes to a stranger's door: every door in level 4 belongs to a neighbour who came to the hut and asked.
5. **One description, two sizes.** A building on the table, a frame of poles, a painted outline on the ground and the finished building are all drawn from the same description in `yard/`, so that what the child planned is exactly what is built.
6. **Every picture of the neighbourhood is made from the record.** No level draws a neighbourhood of its own. Prove it with three different ready-made records.
7. **A ghost is never mistaken for a real thing:** pale, dashed, half as tall or half as solid, and never on a yellow base.
8. **Paper is paper.** Cards, lists, sheets, slips and photographs are pale paper with a pin or a curled corner. Only paper that can be clicked has a yellow tab or a yellow edge.
9. **Money is small and plain.** A coin is copper-brown with a leaf, a price is one to three coins on a paper tag, and the tin is an old ticket tin. Coins never sparkle, pile up as treasure, pour or rain down, and no sound for money is louder than a block landing on the table. A neighbour is never shown as poor: the families' purses are simply purses with three coins.
10. **The four seasons, the three doors and the two Saturdays each look and sound different.** No two levels share a camera except where a brief says so.

## 6. The rules of feel that the earlier games taught

1. The camera never moves while the child holds or drags anything, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
2. Labels never cover targets. One bubble, one card and one slip at a time. An old note closes when a new step begins.
3. The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
4. Florence's band always has room for three lines, and it is never empty, in any step, wait, film, ride or repeat, and from the first moment of any arrival on a map.
5. Florence's words and what is shown always agree. Make each result one object, and make every sentence, row, mark and film from that one object. Use the writer's whole sentence for each case.
6. A click on the middle of a thing chooses that thing, and a click or a drop that misses gets a kind word, not silence.
7. The first result of each level is recorded when its first test ends, once, and is never replaced.
8. Evidence first: the child sees what happened in the place, then reads a sentence, and only then sees a mark.
9. Nothing is cut by the band or the edge at either size, and nothing needs a scroll.
10. Nothing of a level runs before it is shown. A level file does not start its scene behind the title screen, the map or another level.
11. A thing that can be clicked on the map can really be clicked from the map's camera. Check every plate and every toy of the deck view by a click on its middle at both sizes.

## 7. Rendering and checking

Use the pre-installed Playwright Chromium and do not install it. In the cloud container, drawing is in software at one or two pictures a second: take single pictures of single page loads with `?at=`, one browser at a time, with generous timeouts, and work out every timing from the clock and never from the number of pictures drawn. Take one test picture before any round of pictures. Whole plays of the game are run only by the main session. Do not stop a run and delete its pictures; a new run goes to a new pictures folder. Never stop a process you did not start. Check every module file with `node --input-type=module --check < file`.

## 8. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** When the level gains or loses a step, a page or a button, `play.mjs` and the game's `game/play.mjs` are changed in the same piece of work. It plays the sample paths in your brief from start to finish, saves a numbered picture of every step, and prints every page error, the record, the discoveries made and the counts in your brief. On every page and every held sentence it waits 30 seconds without the mouse and confirms that the words have not changed. It takes a picture of each discovery's slip at the moment it appears and confirms that the slip covers nothing pressable. At every result it checks that each row's mark equals the model's answer for the arrangement on the screen.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It finds each target on the screen (the level may publish its targets' screen positions on `window.yard.targets` for this purpose only) and uses only the mouse. It plays the level once carefully; once carelessly, clicking during every film, double-clicking every button, clicking every label, dropping every dragged thing outside every target and pressing the story button the moment it appears; does every drag also as a click and a click; clicks the dead middle of every target; hovers over at least ten toys and checks that each moved; plays carefully again at 1366 by 768; comes back and uses "Skip the instructions"; and uses "Show me" on the page to try. The level must never stick, show an empty band, skip a step unseen, make a discovery twice or show words that are untrue.

## 9. Before you report

1. Run both scripts to the end with no page errors, and make one contact sheet of each.
2. Open your own pictures and judge them against the brief. Is every word whole? Is the camera as written and are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does more than one thing have the turning outline? Does any label that only tells have a pill, a box or an outline? Is any slip, bubble or card over a target? Does anything harmful look nicer than the eco choice beside it? Does a coin, a tag or the tin look like a button, or appear in a level that has none? Does the figure on the tin equal the coins drawn in it? Does any picture show "points" or a figure for discoveries, or an empty place for a stamp? Repair what does not match.
3. Go through your brief's "Finished when" list item by item, with a picture for each.
4. Write `NOTES.md`: how to run the level, what was checked and what was not, the counts as numbers, and a real list of what is still weak.
5. Answer the four questions of the proud test in `NOTES.md`, looking at your contact sheets as a child of 10 would: is the level long enough, does it need more activities or scenes, are you proud of it, and are you impressed by the experience a child will have? Your yes is a first filter only. A design agent who did not build the game judges the proud test from the pictures and writes the plan of repairs, and the main session looks at the contact sheets before anything is accepted.

## 10. The builder of the shared place has five more duties

1. Prove every "result that must come out" in every brief with `yard/model-check.mjs`, run by plain Node, and list the results in `yard/README.md`. The prices and the tin are part of the models: `place-model.js` holds the prices of the pieces, the sloping plots and the spare coins; `poles-model.js` holds the price of one home for each number of homes and the purse of three coins; `year-model.js` holds the prices of the upgrades and the coins each season brings. The director's own rough runs, with the budget in, are in `model-runs/`; where your result differs from a figure in a brief, stop and report it.
2. Deliver the one test picture and then the eight sample pictures at both sizes, as section 2 says, and rework the place until each is a picture to be proud of. The grey yard, the table with five faces, the built neighbourhood in spring and the photograph are the four that matter most.
3. Give `yard/alive.js` an answer for every kind of thing the place can draw, including every thing of level 6.
4. Write the ledger exactly as section 9 of the direction lists it, in the form of `../discovery/README.md`, with the writer's sentences, under the key `planners.discovery.v1` and with no `card`, and write `yard/discoveries-check.mjs`. The record gives this game 5, 5 and 15 for each mini-game; an event of 15 has the kind `improve`. If the shared module refuses 15, stop and report; do not change the values.
5. Write `yard/click.js`, which marks what can be pressed and chooses the one next press for the turning outline, so that no level builds its own.

## 11. The builder of the joined game has six more duties

1. The deck view is made from the record every time it is shown. Prove it by changing each level's field in turn and taking a picture before and after.
2. Florence's words on the deck view are made from the same record as the picture.
3. A plate that is not open is not drawn, and only the next level's plate has the turning outline.
4. The discovery glass shows the same rim on the deck view and in every level, has no figure, and makes each discovery once only across going back into levels. It is hidden in level 6 and on the question sheets. The mission can be finished with no discoveries at all; prove it with the careless play.
5. A new game begins with the title screen, and no level's scene starts behind it. A child who comes back part-way lands on the deck view. A child who comes back to a finished mission sees the three choices of `game/finished.js`. "Replay Mission" asks once, then clears the keys that section 8 of the direction marks and the instruction module's memory, and starts a new attempt at the title. It never clears the rewards or the dream neighbourhood. Prove with one play that a stamp earned in a first attempt is still on the postcard after a second attempt with fewer discoveries, and that the discoveries of the two attempts are not added together.
6. `game/play.mjs` plays the whole game from the title to the return to the world map and is kept up with every level. `game/quiz-check.mjs --one-sheet` runs the shared check on every form of every question.

## 12. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You delete nothing. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list, with the paths of the proof pictures at both sizes; the counts; what the mouse script found; what you listed in `NEW-WORDS.md`; your four answers to the proud test; what is in `QUESTIONS.md`; and what you did not check.
