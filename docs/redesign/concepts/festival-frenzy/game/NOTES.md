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

**The whole play after round 2** (`pictures/pp-r2-whole/` and `pictures/pp-r2-whole-b/`): the joined game was played at 1280 by 720 in the cloud copy. The first run played the opening, Pick the Line-up and For You Festival with no problems, then stopped in The Bubble because its play script waited only one minute for Bo's hour to reach its third place while the machine was busy; it found 4 problems, all following from that one wait, and no page errors. The Bubble's play script now waits three minutes for that and for its other conditions, with no check weakened. The second run carried on from the device's memory after For You Festival (`--from 3`) and played The Bubble, Go Viral!, Fake Out! and the finale to the world map with no problems and no page errors, in 29 minutes. The committed contact sheet is that second run's `pictures/pp-r2-whole-b/sheet.jpg`. In the finale's jobs picture the drum emblem now stands whole above the bunting. In the last picture of that run the odd light cannot be picked out (it may have been caught in its dark moment), which item 125 already says needs looking at.

Still owed: a look at 1366 by 768, and a play with the mouse by a person.

## Round 3 carried out (proud plan, 17 December 2026)

This round carried out the section "Round 3" of `PROUD-PLAN.md`, which covers Go Viral!'s view only. The arrangement the design agent proved behind `view=r3` is now the level's only view. Pictures folders are not committed; the contact sheet of the whole play is.

1. **`level.js`: done.** The name `R3` is gone and only its branches are kept: the camera `CAM3` with `minAspect: 2.4`, the crowd's figures at `FIG3`, Marlo and Tip at `WHO3`, and in `layout()` the round 3 places of the three round pictures (108 pixels), the counts and the sentence about the small figures, the megaphone's buttons, Marlo's switches, the held plans (the last three), Marlo's bubble and "Second show" above the counter of Luna Loop's stage. The old camera, the old places of the counts, the scale, the switches, the held list, the lever and the round pictures, the two old places of "Second show" and `slice(-4)` were taken out. The discovery slip is always at the foot of the picture on the left. The furniture is now placed before the counters are worked out, so the rule that hides a counter behind a control uses the controls' new places. The address-only switches `cam`, `fig`, `who`, `ui`, `hideg` and `at=again3` are kept; `view=r3` now does nothing.
2. **`scene.js`: done.** `CAM` and the old places of Marlo and Tip in `buildPlace` are gone (Marlo and Tip stand at `o.who`, or at `WHO3` when none is given). The opening comment and the comment above the camera say what the view now is.
3. **`levels/4-go-viral/BRIEF.md`: done.** The camera paragraph and the bullet about Marlo's and Tip's sizes now state the round 3 arrangement and say that it was decided in round 3; the bullets on the crowd, the desk, the megaphone, the switches, the counts, the round pictures and the slip, the "Finished when" list and the `?at=` names were brought into line. No word a child reads was changed.
4. **`ground/`: not changed.** `ground/layout.js` still holds `CAMERAS.viral`; the joined game uses only `CAMERAS.home`, so nothing uses it.

**Pictures and checks.** `levels/4-go-viral/pictures/r3c-1/` (page-1, loop, desk, result, again3 and end at 1280 by 720), `r3c-2/` (again3 again: the first again3 picture was taken while the slow page was still setting the result up, with the old sentence and no "Second show"; the second matches the proof), and `r3c-1366/` (desk and result at 1366 by 768). Each matches the design agent's proof picture. All five places and the Lookout with Marlo and Tip are in the picture and nothing stands in front of a crowd; the crowd outside the Little Stage's ropes is plain at the loop and the desk; no control lies on a crowd, a counter or other words; in again3 the third held card ends at about y 504, above the band, "Second show" stands above the Main Stage's counter and the first round picture is clear of it; Marlo's bubble ends left of the desk at the loop; at the end the desk, switches and buttons are gone and the counts keep their marks. `window.fest.measure()` gave every attraction's box inside x 0 to 832 and y 0 to 545 in all six pictures.

**The level's own play** (`levels/4-go-viral/pictures/r3c-play/`, with `--back`) passed with no errors, and `words-check.mjs` passed. The pointing ring on the first page finds the Big Board (it is placed from the board's own box, as is the Little Stage's ring). The discovery slip at the foot of the picture on the left was pictured at the why card (`06-why.jpg`), the second result (`18-result-quiet.jpg`) and the plan with room (`21-result-room.jpg`); it covers neither "Hold this plan and count" nor the desk. It can lie over a third held plan, which is item 126 in `../QUESTIONS.md`. The numbers, words, steps, record and discoveries are as they were (the record and the discoveries viral.why, viral.megaphone and viral.revise came out as before).

**The whole play after round 3**, at 1280 by 720 in the cloud copy, in two parts. A first try of levels 0 to 3 (`pictures/r3-whole-a/`) stopped in Pick the Line-up, which round 3 did not touch: on a page drawing four pictures a second its fling was not taken twice, and the run then found 4 problems that all follow from that one miss, with no page errors. Played again unchanged, levels 0 to 3 passed with no problems and no page errors in 35 minutes (`pictures/r3-whole-b/`), and levels 4 to 6 then passed from the device's memory (`--from 4`) with no problems and no page errors in 17 minutes (`pictures/r3-whole-c/`), through Go Viral!, Fake Out! and the finale to the world map. The contact sheet of the whole play is `pictures/r3-whole-b/sheet-whole.jpg` (both parts, one above the other). One picture in For You Festival, `L2/34-walk-wren-again-b.jpg`, is empty apart from the band and the map button; the level's checks passed, so it was most likely taken while the slow page changed scenes, but it should be looked at.

Still owed: a look at the crowd moving at full speed on a machine with a graphics card, and a play with the mouse by a person.

## Round 4: small faults carried out (builder in the cloud copy, 21 December 2026)

This round carried out the section "Round 4: small faults" of `PROUD-PLAN.md`. The design agent had already made most of the changes; the builder wrote the values left for it, took the builder's pictures, and ran the checks. Pictures folders are not committed.

**What the builder wrote.** In `levels/6-finale/scene.js`, the `END` line is now the plan's exact line, and its comment says that the camera is low on the Long Walk behind the friends, looking north-east past the Lookout to the open sky over the Mirror Pond, with the odd light in that sky and Crumbs under it, side on, nose up. In `levels/0-opening/route.js`, `GARDEN` is now `[wx(-12.5) - 22, 0.6, wz(13)]` and its comment says "on the lawn west of her house, on the balloon's side". In `levels/0-opening/level.js`, Florence's height when no `flo` switch is given is now 12 and not 7. In `game/play.mjs`, the careless route now chooses the first later banner that is "next" or "played", as the plan's line says. The address-only switches listed in part 2 of the plan were kept, because the plan says they stay for pictures.

**The builder's pictures** are in `game/pictures/r4-build/` (30 pictures, contact sheet `sheet.jpg`), taken one at a time with `r4-shot.mjs`, with no page error. Each matches the design agent's proof picture:
- The last picture at both sizes and without `oddhold`: `window.fest.measure()` gives the light at x 1100, y 130 at 1280 by 720 (x 1185, y 142 at 1366 by 768), Crumbs 116 pixels tall (126), and the nearest light 183 pixels away (200). All six friends and Tip are whole, and without `oddhold` the light's small point can be seen.
- Go Viral!'s slip: its left edge is at 202 and every held card ends at 186, at both sizes. The end counts: all five places have a count at both sizes, with "Second show" above the Main Stage. The rings: loud and quiet at both sizes, and none without the switch.
- Fake Out!'s programme at both sizes: no cut sign at the right edge. For You Festival's block at both sizes: clear of Wren's round button, with every line whole. The Bubble's windows and the why card: the same as the proofs (the open sport window and the "making" window still meet the edges, as the plan says is left as it is).
- The home view's banners at both sizes: both far banners about 52 pixels wide, with about 12 pixels between Fake Out!'s and the finale's. The kite at both sizes and on the jobs page. The flight at `fu=0.26` and `fu=0.3` at both sizes: Florence is whole on the lawn beside her house, about 55 pixels tall, near x 370 (x 485 at 1366 by 768). `route-check.mjs` passes.
- Fake Out!'s last result at both sizes: the three visitors, then Bo, then Tip, as planned. At 1366 by 768 one of Bo's raised arms lies across part of his face (see `../QUESTIONS.md`, item 127).

**Word checks.** `words-check.mjs` in For You Festival, The Bubble, Go Viral!, Fake Out! and the finale all pass, as before.

**Each changed level's own play at 1280 by 720** (folder `r4-play` in each level's `pictures`). For You Festival, Go Viral!, Fake Out! and the finale passed first time with no problems and no errors; Go Viral!'s end shows all five counts, and Fake Out!'s programme, walk back to the plaza and last result passed. The opening and The Bubble each stopped once on a slow page (the opening on a "Next" press after "Back" during the landing pages, The Bubble while waiting for Bo's hour after the "fair test" page) and passed when replayed unchanged (`r4-play-b`), with no problems and no errors.

**The whole game at 1280 by 720**, in parts. `pictures/r4-whole/` played levels 0 to 3 in 56 minutes with no problems and no page errors. `pictures/r4-whole-b/` played Go Viral! and Fake Out! with no problems, then stopped in the finale after question 3: the fact card was showing but the finale's script did not see its step change within three minutes (3 problems that follow from that one stop, no page errors). The shared discovery code had been changed by another agent that morning, but the level's own play of the finale passed after that change. Played again unchanged from the finale (`pictures/r4-whole-c/`), it passed with no problems and no page errors and ended on the world map with Festival Frenzy finished. The careless route (`pictures/r4-careless-b/`, on the finished game) passed with no problems: it double-clicked Pick the Line-up, pressed the round map button inside it, and came back to the home view. An earlier careless run (`pictures/r4-careless/`) used the record left by the stopped finale. `pictures/state.json` was put back as it was.

**Not done by this builder.** `docs/redesign/FUTURE-UPDATES.md` was not marked, because this builder was told to work only inside the Festival Frenzy folder. Nothing was judged with glow, soft shadows, sound or movement at full speed; the rings of Tip's shout still need a look on a computer with a graphics card.

## Part 2 stage 1 carried out (27 December 2026)

This section records stage 1, "rewards and ending", of `PART-2-PLAN.md` in this folder. Stage 2, the creative exploration, is not built, and "Continue Creating" is shown nowhere. Where this section and an older one disagree, this one is right: the old fact card, the jobs and the boards of the finale are gone, and "Start a new game" no longer clears the flight already seen.

**What the game now has**

- A new player is first offered the five-minute start with Florence. After the title, the world map and the flight, the mission briefing stands alone over the festival, once in each attempt.
- The ledger has fifteen discoveries that add up to 100, with no clues and no card.
- The finale is cut into three pieces, `?seg=show`, `?seg=debrief` and `?seg=farewell`, and the game page joins them with the shared ending: the light show, the Mission Debrief, the three questions, the postcard with its badge, stamp, fact and career sentence over the night scene, the farewell, and the world map. A child who leaves comes back at the part that was reached.
- The postcard shows the emblem the child chose (kite, wave, leaf or drum).
- "My discoveries" and "Start a new game" stand at the top right of the home view. A new attempt keeps the badge, the postcard and the stamp, and starts at the gate with the briefing, without the title, the map and the flight.
- The banners are plain cloth while a sheet or a question stands over the home view, because yellow is kept for what can be pressed.
- The speech bubbles in levels 2 to 5, the plan cards in Go Viral! and the source page in Fake Out! can be read aloud. The buttons show only on a computer with a voice of its own, and the words make room for them.
- The reward pictures and the page that makes them (`shoot.html`) are in `rewards/`. They are taken with `explorer/art/shoot.mjs`; the address needs `&fx=on` for the glow, and `&emblem=` chooses the postcard's emblem.

**Where the plan could not be followed to the letter**

- Section 9.3, step 1, asks for a finished list while `everComplete()` is false. `everComplete()` counts a finished list, so this can never be true. The page asks instead whether this first attempt has been completed in the new record.
- The crew notice in Fake Out! has no speaker button. Once it is posted it exists only as a drawing in the 3D picture, so there is no sheet to read.
- The speaker button of a plan card in Go Viral! stands inside the card, at its left. On the card's corner it was drawn outside the picture.
- With the plan's camera, the emblem on the postcard stands between about a quarter and a half of the height, so it is not wholly in the upper third. Nothing is cut off. Crumbs is partly covered by Tariq's ball.
- While an attempt is not finished, the sheets stand over the home view as it is at that moment, and not over the night scene.
- The plan asks for whole and careless plays at both sizes. The whole play was made at 1280 by 720 and only the ending at 1366 by 768.

**What was played (cloud copy, no graphics card)**

- The whole game at 1280 by 720 (`pictures/p2-whole-1/`): no problems and no page errors, in 71 minutes. The sample path found all fifteen discoveries, so it had 100 of 100 before the finale and earned the stamp. The plain cloth of the banners and the room for the speaker buttons were changed after this play and were checked in the shorter runs below.
- The ending alone at 1366 by 768 (`pictures/p2-ending-1366/`): no problems.
- `--careless` (`pictures/p2-careless-b/`), `--questions` and `--closings` at 1280 by 720: no problems. The careless ending has no stamp. Its 25 discoveries are set by the script (the first of each level); levels 1 to 5 were not played carelessly from start to finish.
- An earlier careless run (`pictures/p2-careless/`) reported that a closed banner gave no sentence. The picture shows the sentence; the script read it after a slow picture, when its time was over. The script now reads it first.
- `part2-check.mjs`: checks words, 1, 2, 3, 5, 6, 7, 8, 10 and 11 at 1280 by 720, and words, 6, 7, 10 and 11 at 1366 by 768. In the first run one check compared against the wrong words for the AI idea; the check was corrected, and it passed at 1366 by 768. "Just below 75" was tested with 70, because every discovery is worth 5 or 10.
- The speaker buttons were looked at with a pretend voice at both sizes. The real voice was not heard.
- Sound, glow and smooth movement need a person at a classroom computer.
- The contact sheet of the changed parts is `pictures/part2-stage1/sheet.jpg`.

**Seen and left as it is**

- After the third question, its own "Go on" is followed by a "Go on" in Florence's band, so there are two in a row, as the plan says.
- In Go Viral! at 1280 by 720, "Hold this plan and count" covers the lower edge of the words "More people watch" and "Tip shouts louder". At 1366 by 768 it does not.

## Part 2 stage 2 carried out (28 December 2026)

This section records stage 2 of `PART-2-PLAN.md`: the creative exploration, "Festival Studio", and its joining to the ending, the three choices and the Explorer Passport. Where the section on stage 1 says that "Continue Creating" is shown nowhere, this one is right.

**What is built**

- The studio is in `../levels/7-festival-studio/`. It has four tabs: "Move things" (two stands change places), "Main Stage" (six acts and three curtain colours), "Decorate" (three dressings, four emblems, three times of day and the drones) and "Visitors" (Tip's four ideas for Ines, Tariq or Wren, the Big Board, and the walk along the route). It saves after every change under `festival.creative.v1`. It counts, times and judges nothing, and it never writes to the record, the discoveries or the rewards.
- The ending now begins with the studio. Its own leave button and the round corner button both go on to the Mission Debrief. A child who closes the page there comes back at the debrief.
- A finished game opens on the night scene with the three choices. "Go to the map" shows the home view. "Continue Creating" and the Passport's `?open=create` open the studio, and leaving it leads to the three choices.
- `rewards/invite.jpg` is the invitation's picture. It is taken from the studio itself with `?shot=invite&fx=on`. The invitation's words are in `rewards-data.js`.
- `fest` is taken out of `CREATIVE_WAITS` in `../../explorer/catalogue.js`, so the replay question speaks of the things the child has created.
- The studio plays the music of the home view.

**Where the plan could not be followed to the letter, and what was chosen**

- The plan's camera for the build view cuts off the gate and the south of the ground at 1280 by 720. The camera stands at `[0, 63, 49.8]`, looks at `[0, 0, 0.5]` and has a field of view of 30, which is below the plan's 36. With 36, the smallest ring was under 40 pixels. The smallest ring is now 40 pixels at 1280 by 720. The very top of the Main Stage is still cut.
- The stage view's camera is nearer than the plan's, because the performer would have been about 68 pixels high. The performer is now 90 pixels or more.
- The ground's ring of drones is above the top edge of the build view, so "Drone lights" seemed to do nothing. In the studio the ring lies flat, lower and in front of the stage's roof, and the drones are larger with their lamps on top.
- The tied balloon is hidden from above, because it would cover stands. It is there during the walk.
- The chosen visitor stands large just inside the gate and not under it, where the arch would hide the face. The streamers are wider than the plan's (0.14), and the balloons and lanterns a little larger, so that they can be seen from above.
- The haze is thinner in the build view, because that camera stands far away.
- The first festival has the light of 17:00, and no time of day is shown as chosen until the child chooses one. This is kept in the saved festival as `evening`.
- All the walking of one walk takes about eight seconds, as in For You Festival, with 2.2 seconds at each stop.

**What was played (cloud copy, no graphics card)**

- `../levels/7-festival-studio/play.mjs` at 1280 by 720 and 1366 by 768, with the real mouse, from a finished game: every tool, three walks (one to its end, one that ends at a bench, one left in the middle), leaving, coming back, "Start again", "Undo", and in from the Passport. Everything passed, with no page errors. The drones' larger lamps were changed between the two plays.
- `part2-check.mjs` at 1280 by 720, with every check (`pictures/s2-check-1/`), and its words and check 4 at 1366 by 768 (`pictures/s2-check-1366/`): no problems.
- `play.mjs --ending` at 1280 by 720 (`pictures/s2-ending/`): from the light show through the studio, the debrief, the questions, the reveal and the farewell to the world map, with no problems.
- `../../explorer/done-agree.mjs` and `../../explorer/passport/ready.mjs --check` pass.
- The contact sheet is `pictures/part2-stage2/sheet.jpg`.

**Not done, and seen**

- The whole game from the opening, the careless play, `--closings` and `--questions` were not played again. Their scripts were changed for the studio and the three choices.
- The names of the three curtain buttons for a screen reader are not written yet (`WORDS-NEEDED-STAGE-2.md`).
- Sound, glow, smooth movement, and whether the studio holds a child for nine minutes need a person at a classroom computer.
- At the Maze of Mirrors the visitor and the stand's own person cover part of its sign during the walk.

## Part 2 stage 2 review carried out (29 December 2026)

This records the section "Part 2 stage 2: Festival Studio" of `PROUD-PLAN.md`, item by item. The files changed are in `../levels/7-festival-studio/`, with `rewards/invite.jpg`.

1. **A stand tells its name and kind: done, with one small difference.** Where a stand carries a figure or the small board, its name stands a little higher (6.8 in place of 5.4), because at 5.4 it covered them. The kind's sign has no dark edge, as planned, and is faint where it falls on a striped awning or on dark grass.
2. **The kind beside each figure: done.** The figure is now a little to the left of its stand and the disc a little to the right, because the sprite is centred over the stand.
3. **The stand on the Big Board.** Change A is done, with one difference: at a stop the small board stands 4 units to the left and not 2.4, because at 2.4 it covered the wider figure of item 2. When a visitor is chosen, the stand on the board is always one of the four stops, so the board without a figure is seen only while no visitor is chosen. **Change B is not done.** `crowdPlan` does give standing figures only, but at thirteen of the nineteen places the group stands inside the walking figures (at eleven of them for most of the time), and in the test picture the two crowds ran together. The plan says to leave it out then.
4. **Larger dressings: done.**
5. **The walk's camera further to the side: done.** At the Maze of Mirrors, the Pixel Tent and the Climbing Wall the visitor's face is clear and the sign's first word can be read. The Main Stage has no wooden sign; the performer and the visitor are both clear. At the Pixel Tent a lamp post crosses the left end of the sign, over its kind sign.
6. **The invitation's picture: done,** at 15:00, taken after items 2 to 4.
7. **The curtain buttons' names: done,** copied from the writer's "Stage 2 review additions".
8. **"Start again" hidden in the first world: done,** through the shared frame's `onHistory`.
9. **The drones' ring and lamps: done.** At 1280 by 720 the top of the ring is close to the top edge of the picture.
10. **Pictures kept beside the sheet: done differently.** They are in the new folder `pictures/part2-stage2-r1/` (`play-1280/`, `play-1366/` and `sheet.jpg`), as this round's task asked, so the earlier sheet is not replaced.

**What was played (cloud copy, no graphics card):** `../levels/7-festival-studio/play.mjs`, with the added pictures and checks, whole at 1280 by 720 and at 1366 by 768. Everything passed, with no page errors. The smallest ring is 40 pixels at 1280 by 720. `part2-check.mjs` and the whole game were not run again, because nothing outside the studio changed but the invitation's picture. Sound, glow and smooth movement were not judged.

## Small faults carried out (30 December 2026)

This records the last section of `PROUD-PLAN.md`, item by item. No sentence was written or changed, and no shared file was changed.

1. **The twelve watchers at the stand on the Big Board: done, with the fallback at two places.** They stand at seventeen of the nineteen places, follow the stand when it changes places, and are hidden while it is lifted and during a walk. At the places of the Pizza Wheel and the Noodle Cart a pole of the strings of lights stands where a watcher would stand, and the plan lists no second side for them, so those two places have no watchers. The smallest distance between a watcher and a walker over 40 seconds is 0.78 (at the Paint Wall); the plan asks for 0.6. `rewards/invite.jpg` was taken again, because its festival has a stand on the board.
2. **The kind sign beside a hovered name: done.** It stands on a cream disc of 30 pixels with a dark edge.
3. **The shoe marks on a visitor's card: done.** Ines has one row, and Wren and Tariq have two. The lowest row ends 8 pixels above the card's lower edge.
4. **The discovery message in Fake Out!: left as it is,** as the plan decided.

**Tool change.** `../levels/2-for-you-festival/play.mjs` takes `--port` and `--fx off`, and waits longer on a slow machine.

**What was played (cloud copy, no graphics card, glow off in most runs)**

- The nineteen places were looked at one by one, and each watcher was compared with the outlines of the things near it.
- Festival Studio's own play passed whole at 1366 by 768. At 1280 by 720 the machine ran out of memory at "Start again" and closed the browser; everything before that had passed, and "Start again" and the Passport then passed in a second run. The smallest ring is 40 pixels at 1280 by 720.
- For You Festival's own play passed whole at 1280 by 720 and at 1366 by 768.
- The whole game was played at 1280 by 720 in joined parts, one level after another, through the ending to the world map. Runs that the machine closed for lack of memory were run again, and every level was finished. Levels 4 and 5 were played from the saved record of the earlier whole play. One check, before Fake Out!, reported that all the banners' names lay on one another; the picture taken a moment later (`whole-b/005-game-home-before-5.jpg`) shows every name in its place, so the check had looked before the first drawing.
- There were no page errors in any run.

The pictures are in `pictures/small-faults-r1/`, and its contact sheet is `sheet.jpg`. In the sheet the pictures of items 1 and 2 are enlarged parts. Whether the watchers move pleasantly, sound and glow need a person at a computer with a graphics card.
