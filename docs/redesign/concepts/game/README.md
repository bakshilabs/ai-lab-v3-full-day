# The Eco Town game: six levels joined into one

This folder holds the start page that joins the six trial levels of Eco Town into one game. It was made on 24 November 2026. Every word on the page is a placeholder.

## What the child sees

The start page shows Eco Town as a small valley with six places, one for each level, joined by one path in the order of the game: Land, Getting around, Homes, Food, Power and School. A place that has not been played is a building plot with stakes and a rope. A place that is done is built, with people in it, and its sign has a tick and the word "Done". The family stands on the path beside the place that comes next, whose plot and sign are yellow. Florence's band is under the picture, with six squares that show which levels are done and one big yellow button that says "Start" or "Carry on".

When the child presses the button, the level opens and fills the page under a narrow bar. The bar has a button that leads back to the town, the number and name of the level, and the six squares. When the level reaches its last closing picture, a yellow button "Go on" stands beside "Play again". It leads back to the town, where the new place grows out of its plot, the family walks on, and "Carry on" opens the next level.

After the sixth level the town is shown at dusk with every window lit, and the camera comes down to the family. The next picture shows three real jobs, a line about the jobs and a line about the break. These words are the approved sample words for Eco Town in `docs/redesign/wireframes-data.js`.

There is no score, no coins, no stars, no timer and no way to fail. Any level may be played again by clicking its sign, whether it is done or not. "Start a new town" empties the town again, after Florence has asked whether the child is sure.

## Part 2 carried out (28 December 2026)

The opening, the ending, the discoveries, the rewards and the creative play were added on 28 December 2026. What was built, what was checked and what was not is in `NOTES.md`. Where the text below says that the three jobs follow the questions, the postcard, the badge and the farewell now follow them.

## The Mission Debrief and Florence's three questions (7 December 2026)

After the finished town at dusk, "Next" now opens the Mission Debrief, then Florence's three questions, then the jobs, as `docs/redesign/DEBRIEF-AND-QUIZ.md` says for Eco Town. The debrief is the town notice board, a paper sheet on two wooden posts under a small roof, laid over the town at dusk. Its three headings are "What happened", "The important trade-off" and "What you did", and its evidence cards are made from what each level sent with its end message. The three questions come one at a time; "Skip the questions" and "Go on" always lead on at once, and the jobs are the same for every child. Nothing is counted.

The shared code is in `../debrief/`. What Eco Town says and shows is in `notice-board.js`, and its look in `notice-board.css`. The town (`town.js`) has two small additions: the windows of a place flash once after the answer Florence was looking for, and a click on a place at dusk makes its people hop.

The record of each level is kept on the device under `eco-town-record-1`, replaced when the level is played again and emptied by "Start a new town". The child's answers to the questions are kept in memory only, and nowhere else. For checking, `?record=sample`, `?record=poor` and `?record=none` use a ready-made record instead (from `records.js`, which `make-records.mjs` makes from the levels themselves), and `?at=debrief`, `?at=q1`, `?at=q2` and `?at=q3` open those screens. `debrief-check.mjs` takes the pictures in `pictures/debrief/`.

### Where the debrief could not be built exactly as the plan says (7 December 2026)

- The plan says the game keeps the answers to the questions in `quiz` on the device. The builder was told not to store answers for a leader's page, so the answers are kept in memory only (`window.game.quiz`) and are lost when the page closes.
- An evidence card's edge is yellow, 3 pixels wide, with a thin ink line round it, because a yellow edge alone hardly shows on the cream paper.
- After another answer, the other answers stay clickable, so clicking one is the same as pressing "Try again". Otherwise they would be yellow and not clickable, which the owner's rule forbids.
- After the third question, "Thank you. Those were my three questions." is the first sentence on the farewell screen with the jobs, and is left out when the child skipped the questions. The rest of the farewell is the same for every child.
- "You tried {first plan} and then kept {plan kept}" uses, as the first plan, the plan tried that is not the one kept, so that a child who went back to the first plan reads "you tried B and then kept A".
- When a level was not played: the first card says which places were not played instead of "You planned six places"; the trade-off column shows one dashed card for Food instead of two; question 1 and question 2 still show Florence's three plans for the land and the three Food cards, taken from the levels themselves (`records.js`), but Florence's sentence leaves out the child's own part; with no record at all, question 3 says only "Yes. Next time, press 'Try another plan' to compare two plans in the town."
- The plan's "In every place, your plan did well on every check" means every place that was played.

## The files

- `index.html` is the page. It loads `../../ui/tokens.css`, `../level-kit/kit.css`, `game.css` and `game.js`.
- `game.js` holds the placeholder words, what is remembered, the band, the frame that holds a level, and the ending.
- `town.js` builds the picture of the town from blocks.
- `game.css` is the look of the title, the signs, the bar and the cards of the jobs.
- `notice-board.js`, `notice-board.css`, `records.js`, `make-records.mjs` and `debrief-check.mjs` are the Mission Debrief and its checks (see above).
- `check.mjs` checks the game in the pre-installed Chromium and saves the pictures in `pictures/`.

The page also loads these files of the kit and of the redesign, all by relative addresses: `../level-kit/shell.js`, `stage.js`, `blocks.js`, `fx.js` and `sound.js`, `../kit-v2.js`, `../../animation/vox.js`, `../../animation/three.module.min.js`, the two fonts `../../animation/inter.woff2` and `bricolage.woff2`, and Florence's picture `../../animation/florence-sprite.webp`. It loads nothing from outside this folder tree and sends nothing anywhere.

## How the game learns that a level has ended

The game never changes a level. It opens the level's own page in a frame with `?next=Go on` added to the address. One small addition to `../level-kit/flow.js` does the rest, and it is described in the kit's README. In short, a level that is held in a frame and has `?next=` in its address shows one more button on its last closing picture, and tells the page that holds it when that picture shows and when the button is pressed. A level that is opened by itself is exactly as before.

A level counts as done when its last closing picture shows, even if the child then goes back to the town with the bar and not with "Go on".

## What is remembered

The numbers of the levels that are done are kept in the browser's own memory on the device (`localStorage`, under the name `eco-town-game-1`). Nothing else is kept. If the browser will not keep it, the game still works until the page is closed.

## How to check it

Run these from this folder. The machine that records draws in software, so the second command takes a long time, and it can be run in parts.

```
node check.mjs start 1440 810          the start page with nothing done, three done and all done, and the ending
node check.mjs join 1440 810 3         from the start page through all six levels to the ending
node check.mjs join 1440 810 3 4       the same, starting at level 4 with levels 1 to 3 remembered as done
node check.mjs sandbox 1440 810 3      the game inside a sandboxed frame in which the browser refuses to remember anything, as on a published page
```

The second command does not play the levels. In each level it jumps straight to the closing pictures with `window.trial.end()`, which exists for this check only. Its pictures prove the way from one level to the next, and not the levels themselves. The Homes level cannot draw its closing picture without the home that the child builds in the play break, so the check lets that scene fail quietly, and the picture of the end of Homes is not the real one. The log says so when it happens.

## What works, as checked on 24 November 2026

The whole way was checked in the pre-installed Chromium at 1440 by 810: the start page, level 1 opening from "Start", and then for each of the six levels the last closing picture with "Go on", the town with the new place built, and "Carry on" opening the next level. After level 6 the school is built and the ending follows by itself, then the jobs, then the town with all six places done. The start page also opens when the browser refuses to remember anything, and the game runs inside a sandboxed frame. No request left the folder tree, and no page reported an error. Levels 1 and 2 were checked against commit `69d3266`, and levels 3 to 6, the ending and the sandboxed frame against the files as they stood at commit `73f16c8` and `f2d3cf2`, while four levels were still being finished by other agents. The pictures are in `pictures/start-1440/`, `pictures/join-1440/` and `pictures/sandbox-1440/`.

## What is weak or left to do

- The game has not been played through by hand from the first press to the last, because the check jumps to the end of each level. A level that stops before its last closing picture would stop the game there, although the bar always leads back to the town.
- Each level still shows its own chip at the top left with a number in it, and some levels show the number of the town (1) there, which sits oddly beside "Level 2 of 6" in the bar. Each level also says on its last picture that it is the end of the trial level. Both belong to the levels, which this folder must not change.
- Going back to the town with the bar in the middle of a level loses the child's place in that level without asking.
- The game was looked at only at 1440 by 810. Smaller windows have style rules but were not looked at.
- The places in the town are the same whatever plan the child chose in a level. A level does not tell the game which plan was chosen, so the mark on the town is "this place is built" and not "this is my plan".
- The sandboxed check serves every file with a header that lets a frame without an origin load it. The place where the game is published must do the same, or the scripts and fonts will not load there.
