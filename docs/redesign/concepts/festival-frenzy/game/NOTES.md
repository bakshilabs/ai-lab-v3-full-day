# Festival Frenzy: the joined game

This folder joins the seven levels of Festival Frenzy (game 7) into one game, in the way that `power-city/game` and `impossible-inventions/game` do it. It was built on 16 December 2026 on the MacBook, in `AI-Lab/games-7-12`.

## What exists

- `index.html`, `game.css` and `game.js` are the game. Open `game/index.html` in a browser served from `docs/redesign`.
- A new game opens the opening level ("A guide that knows nobody") at once. The opening itself shows the game's title screen with its one "Start" button, the shared world map of chapter 2 with the Festival Frenzy sign, and the balloon flight, so the joined game does not draw a title screen of its own.
- When a level ends, the game shows its own map: the festival ground seen from the basket of the tied balloon (the ground's postcard camera `home`), at the hour of the furthest level finished, with the Lookout's digital clock showing that hour. Each level has a tall banner at its own place, drawn by the ground (`ground.banners`), with the level's name above it in white words with a thin dark edge. A finished banner is yellow with the child's emblem and can be played again; the next banner is yellow and has the turning outline; a banner that is not open yet is cream, flaps when clicked, and Florence says which level comes first.
- After each level the camera glides to that level's place and back, with a chime, and the home view shows the marks of the child's work (listed in `QUESTIONS.md`, item 112).
- The round map button at the top left opens the shared world map (`../../world/index.html?from=fest`). At the top right are "My discoveries" (the shared discovery glass and the fact card), "Start a new game" (it asks first, then clears the game's record, its discoveries, the instruction pages already seen and the flight already seen, and opens the title screen) and the music switch.
- Music: the home view and the opening and Pick the Line-up play Summer Park, For You Festival and The Bubble play Flowerbed Fields, Go Viral! plays the eight-bit piece, and Fake Out! and the finale play Summer Sunday. The owner has not chosen pieces for this game.
- The record is kept on the device in the ground's own keys (`festival.v1`, `festival.game.v1`, `festival.discovery.v1`). The list of finished steps holds both the name and the number of each level (see `QUESTIONS.md`, item 109), so that the world map shows Festival Frenzy as finished after the finale.
- The finale holds the Mission Debrief and Florence's three questions; its last button, "To the world map", goes to the shared world map. `?stay` keeps the game on the home view instead, for tests.
- Checks in the address: `?step=<n>` opens level n with the levels before it made ready, `?map=<n>` shows the home view as if levels 0 to n were finished (with `&keep` it shows the record as it is), and `?finale=1` opens the finale from the home view for a leader.

## Changes in the levels

No level file was changed. Each level already ends with `festivalFrenzy: 'end'` or `'next'` messages, and the joined game names each level's last button with `?next=` ("Go on", and "To the world map" for the finale).

## The play script

`play.mjs` plays the joined game with a real mouse at 1280 by 720 (or `--size 1366x768`). It reuses each level's own sample path from that level's `play.mjs`, run inside the game's frame, and checks the home view after every level: names that touch each other or the buttons, more than one turning outline, forbidden words, words under 14 pixels, banners outside the picture and an empty band. It writes every picture to `pictures/<run>/` and a contact sheet `pictures/<run>/sheet.jpg`.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/play.mjs --run <new folder> --from 0 --to 6
```

Other flags: `--back` (opens Pick the Line-up again from its banner and uses "Skip the instructions"), `--careless` (clicks a banner that is not open, says no to "Start a new game", double-clicks a banner), `--questions` (the finale with "Skip the questions"), `--closings` (the finale with no discoveries, then "My discoveries" and "Start a new game"). A run with `--from` greater than 0 starts from the record saved after the level before it (`pictures/state-after-<n>.json`).

## What was played

The joined game was built by two builders on 16 December 2026; the first was interrupted while its whole play was running, and the second continued from its files without starting again.

- Shorter runs by the first builder: `pictures/t1/` (the opening), `t2/` (Pick the Line-up; it ended in `failed.jpg`, which the first builder then repaired), `t3/` (For You Festival and The Bubble) and `t4/` (Go Viral!, Fake Out! and the finale, ending on the world map).
- One whole play straight through at 1280 by 720, `pictures/whole-1/`, started by the first builder and finished on its own. Its contact sheet is `pictures/whole-1/sheet.jpg`. It went through all seven levels in order from the title screen with its "Start" button, came back to the home view after each of levels 0 to 5 with the glide and the level's mark, opened the finale from its banner, went through the Mission Debrief, Florence's three questions (with a hint and a wrong answer first), the fact card, the jobs and the class question, and its last button "To the world map" opened the shared world map, which shows Festival Frenzy with "Finished". The run has no `failed.jpg` and no `stopped-` picture, so no level's own path stopped and the game always came back to the home view.
- **What is not known:** the whole play printed its list of problems and its count of page errors only to its own output, which the second builder was not allowed to read (the Mac's safety check refused it), and the second builder's own whole play, which keeps that output in a file, was refused as well. So "no page errors" has not been shown for the whole play. The commands are in `../HANDOVER.md` under "The joined game". The plays at 1366 by 768 and with `--back`, `--careless`, `--questions` and `--closings` have not been run.

## What is still wrong

- **The For You Festival banner is almost hidden** behind the corner of the balloon's basket and the edge of Florence's band, at the bottom right of the home view. Its name can be read and the play's click found the visible part of the cloth, but a child sees only a strip of it when it is the next banner.
- **At dusk and at night (after Go Viral! and Fake Out!) the banners are dark** and the next banner far away at the Main Stage is small, so the turning outline of the next banner is hard to see in the pictures. Florence's band says which banner is next.
- On the shared world map the signs of Impossible Inventions and Rocket Base overlap each other, and the sign of Operation Surprise is cut by the sign of Rescue Crew. This is the shared world map's own layout and was not changed here.
- These three were not repaired, because no picture could be made after a change to check it; the second builder changed no code.
- The words still missing are listed in `NEW-WORDS.md`, and the choices made where the direction was silent are items 109 to 117 of `../QUESTIONS.md`.

## Repaired and played in the cloud copy (16 December 2026)

On the MacBook a whole play stopped with "the level 1-swipe-the-line-up did not open in the game", after the opening had played through, with the home view showing Florence saying that Pick the Line-up is next. These are what was found and changed in the cloud copy (branch `claude/gifted-archimedes-2ud0gv`), and what was played there.

### Why level 1 did not open

The home view does not listen to clicks for 0.6 seconds after it appears (`guardUntil` in `game.js`, so that a double click cannot open a level twice). The play script's `homeReady()` returned as soon as the home view was shown, and on the fast MacBook the script then checked the view, took its picture and pressed the banner inside those 0.6 seconds, so the click was rightly ignored and the level never opened. On the slow cloud machine the same steps took longer than 0.6 seconds, which is why the fault did not show here at first. Nine joined games have the same guard.

### What was changed

- `game.js`: `window.game` has a new reading, `ready`, which is true once the home view is shown, nothing moves and the guard has passed. Nothing a child sees changed.
- `play.mjs`: `homeReady()` also waits for `ready`. `fromHome()` waits for it again just before pressing a banner, and afterwards checks that the game began to open the level; if it did not, the run stops with a clear sentence and a picture `banner-<n>-not-opened`, instead of waiting three minutes for a frame.
- `../levels/1-swipe-the-line-up/play.mjs` (the level's own sample path, which the joined play reuses): on a machine that draws two or three pictures a second, two waits were too short. `heldIfAny()` now first waits while the level is busy, and waits as long as any other press when the level says it is holding a page. A fling with the mouse is now checked: if the level took no decision from it, the script waits for the act to be ready, flings once more, slowly, and stops the path if the second fling is not taken either. No check was removed or loosened.

### What was played here, at 1280 by 720

- `pictures/cloud-05-whole/`: the whole game from the title screen to the world map, levels 0 to 6 in one run (71 minutes here). Page errors: 0. Problems: none. The world map at the end shows Festival Frenzy as finished. Its contact sheet is `pictures/cloud-05-whole/sheet.jpg`, the only picture folder committed.
- `pictures/cloud-06-back-careless/` (`--back` and `--careless`), `pictures/cloud-07-questions/` (`--questions`) and `pictures/cloud-08-closings/` (`--closings`): each 0 page errors and no problems. Because every level had been played, the careless route found no banner that was not open yet, so that part of it was not tried.
- Earlier, shorter runs on the way: `cloud-01` (it found the fling fault), `cloud-02-L1` and `cloud-03-L2-6` (both passed), and `cloud-04-whole` (it stopped at the same fling fault, which led to the second repair). Their pictures are kept and not committed.

### What is still wrong

- **"My discoveries" shows two placeholders to the child:** the book's title reads "[placeholder: the title of the discovery book]" and its closing button reads "[placeholder: close the book]" (`pictures/cloud-08-closings/003-game-closings-my-discoveries.jpg`). They come from the shared discovery module, because this game's `../ground/discoveries.js` gives no `words` for them, as the other games' ledgers do. The ground is not the joined game's to change and no builder writes these words; they are listed in `NEW-WORDS.md`. The home view's word check does not look inside the open book, so the play does not count it.
- **One picture in For You Festival is empty in the cloud copy:** in both whole plays here, `L2/34-walk-wren-again-b.jpg` (the second picture of Wren's repeat walk at double speed) shows only the cream page and Florence's band, with no festival. The same picture taken on the MacBook (`pictures/whole-1/L2/34-walk-wren-again-b.jpg`) shows the walk properly, so this is probably the slow software drawing of this machine and not a fault of the level, but it has not been proved.
- The faults listed above under "What is still wrong" still stand (the For You Festival banner almost hidden behind the basket, dark banners at dusk and at night, the shared world map's overlapping signs). They were not changed.
- The play at 1366 by 768 has not been run.

## Round 1 carried out (proud plan, 16 December 2026)

An Opus builder carried out `PROUD-PLAN.md` in the cloud copy, "must" items first. The pictures named here are in `pictures/pp-r1-items/` (pictures are not committed; one contact sheet of the last whole play is). Where an item could not be built as written, the reason is in `../QUESTIONS.md`, items 118 to 123.

1. **Go Viral!'s one view: not done as written; one part done.** The plan asks for a band of sky, the whole plaza and a Little Stage at least 150 pixels wide in one view from the Lookout, and from the Lookout's height those three cannot be in one picture (the numbers are in `../QUESTIONS.md`, item 118). The camera was not changed. The counters now stand centred above each place, over its rope and sign, in larger figures (`item1-go-viral-counters.jpg`).
2. **The finale's emblem: done, except the width for three emblems.** The camera tilts up in one eased move when the drones start to draw, the emblem is drawn larger and lower over the Main Stage and drifts back to its old place for the steps after the show, the strings of bunting and lanterns that crossed it were moved or lowered, and the Lookout's clock shows 21:30 once. The faces of Marlo, Pia, Ines, Tariq, Wren, Bo and Tip are whole along the bottom. The finished wave is 343 pixels wide; the kite (201), the leaf (227) and the drum (292) are narrower than 320 because of their shapes (`item2-finale-emblem-*.jpg`, item 119).
3. **The last picture of the hour: partly done.** The camera is level at shoulder height and looks north past the stage's side; the odd light is 32 pixels across and 166 pixels from the nearest lantern; Crumbs stands whole, in profile, looking at it; Bo, Wren, Tariq, Pia and Marlo turn to it. The sky fills 33 per cent and not 40, and Crumbs is 90 pixels tall and not 110; the odd light blinks green and pink and never goes dark (`item3-finale-end.jpg`, item 120).
4. **For You Festival's walk stops: done.** The camera now comes round to the visitor's face in an eased half second before the visitor reacts, on the side that is clearest of posts and signs. All twenty stops of Ines, Tariq and Wren show a face about 121 pixels wide and 340 tall, turned 17 degrees from the camera, with nothing in front of it (`item4-walk-stops-*.jpg`).
5. **The home view's banners: done.** For You Festival's banner stands clear of the basket, its rope and Florence's band (104 by 112 pixels); The Bubble's banner moved so that the basket's rope passes neither it nor its name; the finale's banner stands in front of the Main Stage and is 64 by 109 pixels; a banner that can be pressed has an unlit yellow face at every hour, and one not open yet stays cream and takes the light (`item5-home-views.jpg`, item 122).
6. **Fake Out!'s rule board and end: done.** "What Tip does now" has its own line above the two buttons with its arrow pointing down at Tip's present rule; both buttons have dark ink; the chosen one has a tick and a dark ring. At the end the wall shows the first clip under its grey "Not true" strip with the crew's notice, the child's cards and the stamp beside it (`item6-rules-boost.jpg`, `item6-rules-check.jpg`, `item6-fake-out-end.jpg`).
7. **For You Festival's ending: done.** The last picture is close to the Pixel Tent: Bo (232 pixels tall, face showing, wristband glowing teal) runs to its door, Wren (274 pixels) watches him in three-quarter face and says the writer's sentence P4-2 in a bubble, the tent's sign can be read, and Ines and Tariq go by behind (`item7-for-you-end.jpg`). They do not walk on ribbons, because the end scene draws none (item 123).
8. **The Bubble: words only.** The writer's two sentences P4-3a and P4-3b are in the level. Bo's place in the hour, the bubble's skin, the pale rings, the window labels and the last picture were not done for lack of time.
9. **Fake Out!: words only.** Florence's band on the last result holds the writer's one sentence P4-1 after the rule "Boost it straight away"; after "Pause it" that sentence would not be true, so the band keeps the three lines (item 121). The round picture during the count, the faces in the last result and the programme board were not done for lack of time.
10. to 13. **Not done for lack of time.**
14. **Not this builder's work** (the shared world map).

Also changed for the checks: the level play scripts and the game's play script wait three minutes, not one, for the same conditions as before, because the cloud machine was shared with other renders and steps took longer than a minute (the opening's landing waits four minutes). No check was weakened.

**The whole play after round 1** (`pictures/pp-r1-whole-3/`, its contact sheet `pictures/pp-r1-whole-3/sheet.jpg`): the joined game was played from the title to the world map, levels 0 to 6 at 1280 by 720 in the cloud copy, with no problems and no page errors, in 101 minutes (225 pictures). Two earlier attempts (`pp-r1-whole`, `pp-r1-whole-2`) stopped on one-minute waits in the opening's landing and in Pick the Line-up while the machine was busy with other renders; the waits were lengthened as described above and the third attempt passed. Seen in its pictures and still to look at: in the finale's jobs picture the emblem, back in its old place over the stage, is cut by the top edge as it was before this round (`L6/15-game-jobs.jpg`).

## Round 2 carried out (proud plan, 17 December 2026)

This round carried out the section "Round 2" of `PROUD-PLAN.md`. The proof pictures are in `pictures/pp-r2-items/`, which is not committed (pictures folders are left out of the repository); the contact sheet of the whole play is committed.

1. **Go Viral!'s one view: done in part; its "done when" conditions do not all hold within the plan's limits.** The reviewer's camera was rendered as given and then tuned within the plan's limits by measuring each picture. The camera now stands at the Lookout looking at x -11.4, z -8.1 with a field of view of 50 degrees. Marlo and Tip were moved a little so that both faces show beside the desk, the counters, the list of held clips and the scale were moved to the left side of the picture, a counter is hidden while a person or a control stands in front of its place, and the small slip under a counter is now plain white words with a thin dark edge instead of a pill. What still fails, with the numbers, is item 124 in `../QUESTIONS.md`: at most 111 of the 200 people at the Main Stage can be seen (48 are behind the Lookout's own floor and 41 below the edge of the picture), the ground takes about 42 per cent of the picture and not 45, the counters collide with the first round picture at the result, the Little Stage's counter sits on the counter lines, and Tip's signposts cross Marlo's chin. Pictures: `item1-starting-values-untuned.jpg` (the reviewer's values, not tuned), `item1-go-viral-01-page-1.jpg`, `-11-desk.jpg`, `-17-result-normal.jpg`, `-21-result-room.jpg` and `-24-end.jpg`.
2. **The finale's last picture: done in part.** The friends' heads are upright and tipped up 8 degrees towards the odd light; Crumbs no longer tilts his head; the odd light is larger and blinks green, dark and pink; the drones' trail fades out and is then hidden; the drones fly away more slowly and are drawn at least 4 pixels across. The camera was not moved and nothing was hidden, because moving it by one or two units to the right pushes the friends out and still leaves the bamboo poles, the flagpole, the signpost and the Big Board on the line from Crumbs to the light; the drones also leave the picture about 2.7 seconds after they set off, before the camera settles at 3.4 seconds. The numbers are item 125 in `../QUESTIONS.md`. Pictures: `item2-finale-end-green.jpg`, `-dark.jpg`, `-pink.jpg`, and the two camera tries that were not used, `item2-camera-right-1-unit-not-used.jpg` and `-2-units-not-used.jpg`.
3. **The finale's emblem after the show, Marlo's button and the kite: the first two bullets done, the kite not done.** After the show the emblem is drawn at 0.85 of its size, lower and further back, so that it stands whole between the top edge and the bunting in the jobs and class pictures. The opening's camera tilts 4 degrees less, so that Wren's head stays clear of the launch button, and the launch button is now a round raised yellow plate whose turning outline is round too. The bar behind the second question is gone until the question opens. The kite's tangled tail (a "should") was not done. Pictures: `item3-marlo-button-start.jpg`, `item3-emblem-jobs-kite.jpg`, `item3-emblem-class-kite.jpg`, `item3-q2-no-bar.jpg`. The drum emblem was not checked on its own.
4. **The Bubble, Bo's face in his hour: done.** At all twenty places Bo's whole face is in the picture, with at least 57 pixels between his head and the edge, and his face is about 150 to 190 pixels tall. When he cheers or waves, his arms now stay beside his head instead of crossing his face. Pictures: `item4-bubble-eight-visits.jpg`, `item4-bubble-bo-close.jpg`.
5. **The Bubble's labels and ring: not done** for lack of time.
6. **Fake Out!'s last result: the first bullet done, the second not done.** After the rule "Pause it and ask the crew to check", Florence's band holds the writer's sentence P5-1 from `../WORDS-WRITTEN.md`, exactly as written; after "Boost it straight away" it keeps P4-1. The level's play script now checks that the band holds the sentence the game chose. Bo in the left round picture was not done. Picture: `item6-fake-out-last-result-pause.jpg`.
7. **The home view's two far banners: not done** for lack of time.
8. **Go Viral!'s two plans as two pages: not done** for lack of time.
9. **The flight, Florence can be found: not done** for lack of time.

The decisions on the earlier questions 118 to 123 were followed where the work was done: 118 and 120 are carried on in items 124 and 125, 121 is closed by the writer's sentence, and 119, 122 and 123 needed nothing more from this round. The Fake Out! sign spelt "Bothouse Stage" and the shared world map's signs were left alone, as they are not this builder's work. No new words were needed (`NEW-WORDS.md` is unchanged).

Also changed for the checks: the finale's play script waits three minutes, not one and a half, for the same conditions, because the shared machine was slow; no check was weakened. Each level that was changed (3, 4, 5 and 6) was played on its own with no errors, and its word check passed.

Still owed: a look at 1366 by 768, and a play with the mouse by a person.
