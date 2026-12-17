# Final checks of games 7 to 12 (17 December 2026)

These are the final checks of the games of chapter 2, run in the cloud copy on 17 December 2026 by a helper agent. For each game the plan was one whole play of levels 0 to 6 at 1366 by 768, and then the four short routes (going back into levels, a careless child, the questions, and the closings) at 1280 by 720, once each. Every run used the game's own `play.mjs`, started as `NODE_PATH=$(npm root -g) node <the game's game/play.mjs> <flags>`. The whole play was run in two parts that carry the saved record forward, levels 0 to 3 and then levels 4 to 6. The routes were started with `--from 7`, so that they began from the finished game without playing every level again.

No `play.mjs` was changed, and no run was repeated. No game code, words or design were changed. The faults listed below were seen in the pictures and were not repaired.

The owner has asked for a third round of rework on Festival Frenzy, Operation Surprise and Rocket Base, so their code will change in the next hours. **Those three games waited for round 3; their final checks were run after it and are in the sections "after round 3" below.** This document therefore gives the final checks of Impossible Inventions, Smart Port and Rescue Crew. The runs of Festival Frenzy and Operation Surprise that had already been made are recorded at the end as "before round 3", because they no longer describe the game that will be released. Rocket Base was not run at all.

Later on 17 December 2026, once Festival Frenzy's round 3 was built, its final checks were run in the same way, and they are recorded in the section "Festival Frenzy (after round 3)".

"The level's own checks" are extra checks written into each level's play script, for example that two things on the screen do not overlap or that a test does not take too long. The script reports them separately and does not count them as faults of the joined game, so a run can say "no problems" and still list them. They are given here so that the design agents can judge them.

## Impossible Inventions

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run fc-1366-a --from 0 --to 3 --size 1366x768` | yes | 0 | 0 | 27 |
| `--run fc-1366-b --from 4 --to 6 --size 1366x768` | yes | 0 | 0 | 14 |
| `--run fc-back --from 7 --back` | yes | 0 | 0 | 13 |
| `--run fc-careless --from 7 --careless` | yes | 0 | 0 | 1 |
| `--run fc-questions --questions` | yes | 0 | 0 | 3 |
| `--run fc-closings --closings` | yes | 0 | 0 | 5 |

Every run finished with no problems and no page errors. The first part of the whole play made 114 pictures and the second part made 76.

The level's own checks found nine things in the second part. In Crash Test, four tests took longer than the 7 seconds the script allows (the weighing took 9.4 seconds, the ride 12.1, the wriggle 9.3 and the rain 9.7), and "Run all four again" took 20.9 seconds where the script allows 11. In Inventor Showdown, the first ride took 14.0 seconds where the script allows 9.3, and a card lay over the ribbon at three moments, when Juno tied, when Fizz tied and when the defence was done. The cloud copy has no graphics card and plays slowly, so the times may be longer here than on a classroom computer.

In the careless route, the game was already finished, so no level was still locked and the script skipped the part that clicks a locked level. In the closings route, the card stayed face down, the record of the questions was `[0,0,0]`, and the world map showed Impossible Inventions as done.

These things were seen in the pictures at 1366 by 768:

- In `docs/redesign/concepts/impossible-inventions/game/pictures/fc-1366-a/L3/12-hoist-click.jpg`, Juno's speech bubble ("It is so slow…") lies over the third rule on the brief card, so that rule is hard to read.
- In `docs/redesign/concepts/impossible-inventions/game/pictures/fc-1366-b/023-L6-16-after-questions.jpg`, the fact card covers Florence's band, and her sentence is cut off at "Thank you. Those were my thre". Smart Port shows the same thing.
- In `docs/redesign/concepts/impossible-inventions/game/pictures/fc-1366-b/027-L6-20-end.jpg`, Juno stands behind the name board. This was already known.
- In `docs/redesign/concepts/impossible-inventions/game/pictures/fc-1366-a/L0/01-title.jpg`, the title screen shows large plain white blocks. This is probably because the cloud copy has no graphics card, and it is seen on other games' title screens too.

The contact sheets of the whole play are `docs/redesign/concepts/impossible-inventions/game/pictures/fc-1366-a/sheet.jpg` and `docs/redesign/concepts/impossible-inventions/game/pictures/fc-1366-b/sheet.jpg`.

## Smart Port

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run fc-1366-a --from 0 --to 3 --size 1366x768` | yes | 0 | 0 | 67 |
| `--run fc-1366-b --from 4 --to 6 --size 1366x768` | yes | 0 | 0 | 38 |
| `--run fc-back --from 7 --back` | yes | 0 | 0 | 4 |
| `--run fc-careless --from 7 --careless` | yes, but it failed | 1 | 0 | 3 |
| `--run fc-questions --questions` | yes | 0 | 0 | 8 |
| `--run fc-closings --closings` | yes | 0 | 0 | 9 |

The whole play passed. The first part made 109 pictures and the second part made 99. At the end the last button said "Go to the map of the whole world", and the world map showed Smart Port as done.

**The careless route failed with one problem: "the Port Board has no place on the map where a click reaches it".** The script looks on the port map for a point on the Port Board that a click can reach, so that it can check that one click brings the close look and the next click brings the camera back. It found none, and it also found no such point for box 07. This is not a slow page that had not answered yet: the same problem appears in an earlier run in the same folder (`docs/redesign/concepts/smart-port/game/pictures/cc1.log`), so it happens every time. Either the game's numbered boards now cover the Port Board, or the script's way of finding the point no longer fits the map. That is for the game's builder to decide, so the script was not changed. Every other part of the careless route passed: the locked board gave Florence's sentence "Crane Scheduler comes first, so this board is not open yet", "No, keep my game" kept the game, and the map button inside a level went back to the map. The careless route starts from the record saved after level 2, which is why a board was still locked.

The level's own checks found these things. In the opening, Marla was 234 pixels tall where the script asks for at least 300, and Finn was 165 pixels where it asks for at least 220. In Container Sort, the frame lay over the box at five moments, the cards lay over the box once and the list lay over the box once. In Crane Scheduler, the strip lay over crane C's ring once. In Hand-off Debugger, there were six overlaps: the panel over Tally's spanner twice, Lofty's hook over Finn's bubble twice, and the tag over Lofty's hook and over Tally's bubble once each. In Port Rush, the large picture of the second shot went past the edge of the picture and lay over the strip and the earlier pictures. In the closing, the canister went past the edge of the picture at three moments (the lamp, the flash and the end).

These things were seen in the pictures at 1366 by 768:

- In `docs/redesign/concepts/smart-port/game/pictures/fc-1366-a/L1/18-try3-result-1366.jpg`, the discovery slip at the top left covers the result line under it, and Florence's band has grown so tall that the "Change the jobs" button sits above the band's top edge, over the picture. Pictures `L1/13`, `L1/14` and `L1/19` in the same folder have the same stacked layout.
- In `docs/redesign/concepts/smart-port/game/pictures/fc-1366-a/L3/21-plan2-result-1366.jpg`, Florence's band grows to about 290 pixels with four items stacked on the right, so the picture above it shrinks to about 475 pixels. Nothing is cut off.
- In `docs/redesign/concepts/smart-port/game/pictures/fc-1366-b/L4/34-mended-1366.jpg`, the whole picture is dark navy and Florence's band is empty. The picture was probably taken in the middle of a change of scene, but it is worth a look.
- In `docs/redesign/concepts/smart-port/game/pictures/fc-1366-b/L5/17-shift1-card-e7-1366.jpg`, the middle picture on the card, "What Lofty did", is an empty grey box, and the card covers the labels of the canisters below it, so those labels are cut.
- In `docs/redesign/concepts/smart-port/game/pictures/fc-1366-b/L6/02-debrief-1366.jpg`, the sentences under the cards of the Mission Debrief ("In the rush your port moved 24 of 30 boxes…" and "This is what you did today…") start right at the bottom edges of the cards and touch them.
- In `docs/redesign/concepts/smart-port/game/pictures/fc-1366-b/L6/13-card-1366.jpg`, the fact card covers Florence's band, and her sentence is cut off at "Thank you. Those were m". Impossible Inventions shows the same thing.
- The result screens of Port Rush (`L5/29-shift2-result-1366.jpg` and `L5/31-shot2-large-1366.jpg` in `fc-1366-b`) and the white result words over the bright sky in Crane Scheduler (`L3/16`, `L3/17` and `L3/24` in `fc-1366-a`) are busy, but nothing in them is cut off.

The contact sheets of the whole play are `docs/redesign/concepts/smart-port/game/pictures/fc-1366-a/sheet.jpg` and `docs/redesign/concepts/smart-port/game/pictures/fc-1366-b/sheet.jpg`.

## Rescue Crew

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run fc-1366-a --from 0 --to 3 --size 1366x768` | yes | 0 | 0 | 34 |
| `--run fc-1366-b --from 4 --to 6 --size 1366x768` | yes | 0 | 0 | 40 |
| `--run fc-back --from 7 --back` | yes | 0 | 0 | 1 |
| `--run fc-careless --from 7 --careless` | yes | 0 | 0 | 1 |
| `--run fc-questions --questions` | yes | 0 | 0 | 2 |
| `--run fc-closings --closings` | yes | 0 | 0 | 5 |

Every run finished with no problems, no page errors and no errors inside the levels' frames. The first part of the whole play made 147 pictures and the second part made 159. The world map showed Rescue Crew as done at the end.

After going back into a level, every signboard on the map still showed as played. In the careless route the game was already finished, so only "Start a new game" and its question were tried. In the questions route and the closings route no fact card appeared at the closing, because it had already been kept in the whole play. In the closings route the three questions moved on with "Next question", "Next question" and "Go on", and after "Start a new game" the record was empty.

These things were seen in the pictures at 1366 by 768:

- In `docs/redesign/concepts/rescue-crew/game/pictures/fc-1366-a/L1/23-inspect-D.jpg`, the close-up's caption "3 Pine Row 10:00" and its round picture lie over the Brook House result card and the "Power cut" slip.
- In `docs/redesign/concepts/rescue-crew/game/pictures/fc-1366-a/L2/23-mark.jpg`, and also in `L2/34` and `L2/35` in the same folder, the white words over the bright snow are faint and hard to read.
- In `docs/redesign/concepts/rescue-crew/game/pictures/fc-1366-a/L3/13-mark1.jpg`, the buttons in Florence's band reach to about 10 pixels from the right edge. Nothing is cut off.
- In `docs/redesign/concepts/rescue-crew/game/pictures/fc-1366-b/L5/68-slip-evening.jpg`, the slip "You gave each of Tally's plans the answer it needed" covers the start of the count line at the top, so "On time: 12 of 12." cannot be seen and only "Late: 0." and the rest show. Picture `L5/67-result-again.jpg` in the same folder is the same.
- In the careless route, `docs/redesign/concepts/rescue-crew/game/pictures/fc-careless/003-game-careless-in-level.jpg` shows the world map with Florence's band empty, and the title screen at the end of the closings route shows large plain white blocks, as on the other title screens in the cloud copy.

The contact sheets of the whole play are `docs/redesign/concepts/rescue-crew/game/pictures/fc-1366-a/sheet.jpg` and `docs/redesign/concepts/rescue-crew/game/pictures/fc-1366-b/sheet.jpg`.

## Festival Frenzy (after round 3)

Round 3 of Festival Frenzy (Go Viral!'s view) is built, so its final checks were run on 17 December 2026 in the same way as for the three games above, with new run names that begin with `fc3-`, one run at a time. The machine was shared with other agents' plays, so the levels took longer than on 16 December. No run failed, so nothing was played again.

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run fc3-1366-a --from 0 --to 3 --size 1366x768` | yes | 0 | 0 | 42 |
| `--run fc3-1366-b --from 4 --to 6 --size 1366x768` | yes | 0 | 0 | 16 |
| `--run fc3-back --from 7 --back` | yes | 0 | 0 | 1 |
| `--run fc3-careless --from 7 --careless` | yes | 0 | 0 | 1 |
| `--run fc3-questions --questions` | yes | 0 | 0 | 2 |
| `--run fc3-closings --closings` | yes | 0 | 0 | 4 |

Every run finished with no problems and no page errors. The first part of the whole play made 138 pictures and the second part made 87, all at 1366 by 768. The levels took 7.7, 14.5, 12.5 and 6.9 minutes in the first part, and 5.8, 6.6 and 3.1 minutes in the second. The second part ended on the world map with Festival Frenzy shown as finished. The levels' own checks reported nothing in either part.

In the route of going back into a level, Pick the Line-up opened from its banner, "Skip the instructions" was offered and worked, and after going back to the home view every banner still showed as played. In the careless route the game was already finished, so no banner was locked and that part was skipped; "No, keep my game" kept the game; and a double click on a banner opened only one level. That banner was the opening, whose first picture is the map of the chapter, so the script did not try the round map button inside a level (it does that only for a later banner). In the questions route, "Skip the questions" recorded all three questions as skipped and no card appeared. In the closings route the three questions were answered, Florence said that one card in "My discoveries" is still face down, "My discoveries" opened the book on the home view, and "Start a new game" brought back the title screen.

The runs rewrote the game's tracked `docs/redesign/concepts/festival-frenzy/game/pictures/state.json` again, as the earlier runs did; the main session may want to put it back before committing.

These things were seen in the pictures:

- The empty picture of the earlier play, `docs/redesign/concepts/festival-frenzy/game/pictures/r3-whole-b/L2/34-walk-wren-again-b.jpg`, is not empty in this play. The same moment, `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-a/L2/34-walk-wren-again-b.jpg`, shows Wren at the Noodle Cart with the walk's step dots, under the same sentence from Florence. So the empty picture was most likely taken while the slow page was changing scenes.
- In `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-a/L3/03-hour-closed.jpg`, the left half of the picture is washed out in pale blue, as if it was taken in the middle of a fade. The same moment in the earlier play (`r3-whole-b/L3/03-hour-closed.jpg`) is clear, so this is probably a timing moment too, but it is worth a look.
- In `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-a/L2/16-result-ines.jpg`, Ines's result block still sits right against the "Walk with Wren" button and its round icon, as before round 3.
- In `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-a/L3/22-why.jpg`, the label "3 in 4 new" still reaches the right edge of the picture, as before round 3. Nothing is cut off.
- The fault of before round 3 in Go Viral!, where the counter "Places with nobody watching" was crossed by a place label, is gone: in `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-b/L4/11-desk.jpg` the counts stand clear at the top left.
- In `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-b/L4/21-result-room.jpg`, the discovery slip at the foot of the picture on the left lies over the third held plan, so that card's numbers are partly hidden. This is item 126 in the game's `QUESTIONS.md`.
- In `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-b/L4/24-end.jpg`, only three of the five places show their "here, room for" count. The counts of the Main Stage and of the stage on the left, which show in `L4/21-result-room.jpg`, are not there at the end; "Second show" stands above the Main Stage. The design agent may want to check whether this is meant.
- In `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-b/L5/11-programme.jpg`, a sign at the right edge of the picture is cut to "The fi". It is part of the scene behind the programme board.
- The title screen (`fc3-1366-a/L0/01-title.jpg`, and `fc3-closings/004-game-closings-new-game.jpg` at the end of the closings route) shows large plain white blocks, as on the other title screens in the cloud copy.

The contact sheets are `docs/redesign/concepts/festival-frenzy/game/pictures/fc3-1366-a/sheet.jpg` and `fc3-1366-b/sheet.jpg` for the whole play, and `sheet.jpg` in each of `fc3-back`, `fc3-careless`, `fc3-questions` and `fc3-closings` in the same folder for the routes.

## Rocket Base (after round 3)

These checks were run on 17 December 2026 after Rocket Base's round 3 was built ("Round 3 carried out" in `docs/redesign/concepts/rocket-base/game/NOTES.md`). They follow the same plan as the other games: the whole play at 1366 by 768 in two parts, and then the four routes at 1280 by 720, one run at a time.

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run=fc-1366-a --from 0 --to 3 --size 1366x768` | yes | 0 | 0 | 33 |
| `--run=fc-1366-b --from 4 --to 6 --size 1366x768` | yes | 0 | 0 | 29 |
| `--run=fc-back --from 7 --back` | yes | 0 | 0 | 2 |
| `--run=fc-careless --from 7 --careless` | yes, but it failed | 1 | 0 | 1 |
| `--run=fc-questions --questions` | yes | 0 | 0 | 4 |
| `--run=fc-closings --closings` | yes | 0 | 0 | 5 |

The whole play passed. The first part made 170 pictures and the second part made 109, and the levels' own checks found nothing in either part. Kestrel flew in T-Minus 60 after two waits, the closing's three questions were answered, the last button said "Finish", and the world map showed Rocket Base as done, with all six games of chapter 2 finished. In the back route, the opening started again at the paint tins, Engine Fire and Shake Test opened with "Skip the instructions", and every signboard still showed as played afterwards. In the questions route, the hint, two other answers and "Skip the questions" all worked, and the fact card came at the end. In the closings route the card stayed face down, "My discoveries" opened on the map, and "Start a new game" showed the title with an empty record.

**The careless route failed with one problem: "a signboard that is not open gave no sentence".** This is a fault of the play script and not of the game. The picture `docs/redesign/concepts/rocket-base/game/pictures/fc-careless/002-game-careless-locked.jpg` shows that a click on the Abort Drill signboard, which was not open yet, made Florence say "The shake test and the navigation test both come first." The script looks for the words "comes first", which this sentence does not contain, because it says "come first". The script also reads Florence's box only after it has taken the picture, and on this slow machine that can be later than the 3.5 seconds for which the game shows the sentence, so it read the map's sentence again. The careless route had never been run before (`NOTES.md` says it was not tried in rounds 1 and 2). It was not replayed, because the words would not match on a second run either. Every other part of the careless route passed: the Evidence Wall opened and closed, "No, keep my game" kept the game, a double click on a signboard opened only one level, and the round map button inside a level went back to the map without counting the level as played.

These things were seen in the pictures:

- In `docs/redesign/concepts/rocket-base/game/pictures/fc-1366-a/L0/10-told-1.jpg`, the dashed teal ring round Kestrel's model in the opening runs through Imani's speech bubble and through the title "The opening". The words can still be read.
- In `docs/redesign/concepts/rocket-base/game/pictures/fc-1366-b/L5/42-liftoff-beach.jpg`, the third view of the lift-off at 1366 by 768 shows Kestrel leaning strongly to the left and cut off by the top left corner, beside the map button, with a large white cloud at the left. `NOTES.md` describes Kestrel climbing nearly straight and leaving the top of the picture to the left of the clock. The room view (`L5/40-liftoff-room.jpg`) and the crowd's view (`L5/41-liftoff-lawn.jpg`) look as `NOTES.md` describes. The design agent may want to look at this picture.
- In `docs/redesign/concepts/rocket-base/game/pictures/fc-1366-b/L6/17-rising.jpg`, the look upward at 1366 by 768 is already very pale, so the trail and the tower are faint. The same moment at 1280 by 720 in the routes (`fc-closings/Lclosings/17-rising.jpg`) is not pale, so this is probably the slow machine taking the picture later in the fade.
- In `docs/redesign/concepts/rocket-base/game/pictures/fc-1366-b/L6/18-world.jpg` and `L6/19-space.jpg`, Florence's band still says "The white trail is the path Kestrel took from the pad up into the sky." while the picture shows the chapter 2 world map and then the night sky. The same is seen in the questions and closings routes. The design agent may want to check whether the sentence is meant to stay.
- In `docs/redesign/concepts/rocket-base/game/pictures/fc-1366-b/L6/12-card.jpg`, the fact card covers Florence's band, and her sentence is cut off at "That was my last question". Impossible Inventions and Smart Port show the same thing.
- In `docs/redesign/concepts/rocket-base/game/pictures/fc-questions/Lquestions/16-skipped.jpg`, the fact card is a pale striped panel with a white circle and no words. The next picture shows the card whole, so this was probably taken while the card was turning over.
- The title screen (`fc-1366-a/L0/01-title.jpg`, and `fc-closings/005-game-closings-new-game.jpg` at the end of the closings route) shows large plain white blocks, as on the other title screens in the cloud copy.

**T-Minus 60's own `play.mjs --again` and the step "know".** The level's own script `docs/redesign/concepts/rocket-base/levels/5-t-minus-60/play.mjs --again` stops at the step "know" (`levels/5-t-minus-60/pictures/play-again-1280x720-20261217-092847/`). This is the script's path being out of date, not a fault that stops a child. The level moves on to "know" after any two looks, and the --again path looks at the balloon reading and then the window. Since round 2 (item 7 of `PROUD-PLAN.md`), the ring round the window sits on the middle panes below the clock, and the opened balloon reading lies right over it (`12-look-balloon.jpg` in that folder). The script's click on the window ring therefore lands on the balloon reading, which only closes it, and the script then waits for "know" until it gives up. A small read-only check (the level opened at `?at=look`, one click and then a second click at the window ring's centre, nothing changed) showed that the first click closes the balloon reading and the second click looks at the window and brings the step "know". A child who clicks the window while the balloon reading is open therefore needs one more click, and the ring the game points to next is Tick's, which the balloon reading does not cover. Whether the opened reading should cover the window ring is for the design agent to decide.

The contact sheets are `docs/redesign/concepts/rocket-base/game/pictures/fc-1366-a/sheet.jpg` and `fc-1366-b/sheet.jpg` for the whole play, and `sheet.jpg` in each of `fc-back`, `fc-careless`, `fc-questions` and `fc-closings` in the same folder for the routes. The logs are `fc-1366-a.log`, `fc-1366-b.log` and `fc-<route>.log` in the same `pictures` folder.

## Operation Surprise (after round 3)

These checks were run on 17 December 2026 after Operation Surprise's round 3 was built ("Round 3 carried out" in `docs/redesign/concepts/operation-surprise/game/NOTES.md`), in the same way as for the other games: the whole play at 1366 by 768 in two parts that carry the saved record forward, and then the four routes at 1280 by 720, one run at a time. This game's `play.mjs` names each run itself (`run-<time>-<kind>`) and has no `--run` or `--from 7`; its routes start from the record saved by the whole play (the careless route opens the map with only the opening done, as the script is written). Nothing in the game, its words or its scripts was changed. No run failed, so nothing was played again.

| Run (folder in `docs/redesign/concepts/operation-surprise/game/pictures/`) | Flags | Finished | Problems | Minutes |
|---|---|---|---|---|
| `run-20261217-111808-straight-0-3-1366x768` | `--from 0 --to 3 --size 1366x768` | yes | 0 | 33 |
| `run-20261217-115700-straight-4-6-1366x768` | `--from 4 --to 6 --size 1366x768` | yes | 0 | 28 |
| `run-20261217-122709-back` | `--back` | yes | 0 | 4 |
| `run-20261217-123038-careless` | `--careless` | yes | 0 | 2 |
| `run-20261217-123636-questions` | `--questions` | yes | 0 | 8 |
| `run-20261217-124420-closings` | `--closings` | yes | 0 | 4 |

Every run finished with no problems and no page errors. The first part of the whole play made 44 pictures and the second part made 41. The levels took 4.0, 8.4, 10.9 and 6.9 minutes in the first part, and 8.0, 9.2 and 8.0 minutes in the second. Surprise Countdown ended in the Sun Room, a quiet ending with Nook holding 7 clues, "Finish" went to the world map, and the world map showed Operation Surprise as finished. In the back route, Cake Smuggler left half-way by the map button kept its mark, and Nook's Clue Chain and the party opened again and went back to the map. In the careless route, each locked tag made Florence say "The cake has to come in first. Please start with Cake Smuggler.", five quick presses opened only one level, and the map button inside the level went back to the map. In the questions route, the hint, another answer first and the answer meant worked for all three questions. In the closings route the card stayed face down, "Finish" asked for the world map, "My discoveries" opened the book, and "Start a new game" showed the title with an empty record. Each run's log is `run.log` in its folder, beside its contact sheet `sheet.jpg`. The saved record `pictures/state.json` was rewritten by the runs; it is not tracked by git.

**The three endings at 1366 by 768.** The level's own `docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs --at ending-surprise,ending-knew,ending-quiet` passed with no page errors (`levels/5-surprise-countdown/pictures/run-20261217-125141-at/`), but it did not give the pictures that were asked for, for two reasons. First, its pictures are 1280 by 720 although its header says `--at` uses 1366 by 768: the script gives the size to `newPage` of a context made without a size, and that size is not used. Second, it takes each picture 9 seconds after the level is ready, and on this slow machine that is too early: in its `01-ending-surprise.jpg` everybody except Teddy is still below the table, while "SURPRISE!" is already up and Florence already says "Everybody has sprung up from behind the table". The script was not changed. Instead the same `?at=` addresses (`index.html?speed=1&at=<ending>&record=ready`) were opened by a small separate script outside the repository at 1366 by 768, with pictures at 9, 25 and 45 seconds. They are in `docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/pictures/fc-endings-1366/`, with a contact sheet `sheet.jpg`. The pictures at 25 seconds are the three endings: `ending-surprise-25s.jpg` (everybody up, "SURPRISE!", Dad's open mouth in the close-up window), `ending-knew-25s.jpg` (everybody cheering, Dad saying "Nook told me. I have been practising my surprised face all the way home.") and `ending-quiet-25s.jpg` ("SURPRISE!" with the gap that Florence describes). Every face is whole in all three, and the pictures at 45 seconds are the same as at 25.

**The map label at night.** After the party the house map is at night and the hat on Nook's hub still says "Nook has 0 clues. Nook tells Dad at 12." (`run-20261217-115700-straight-4-6-1366x768/041-map-after-6.jpg`, and every map picture of the back route, for example `run-20261217-122709-back/001-back-map.jpg`). The number is true, because Nook forgot the clues at the end of the party, but "Nook tells Dad at 12" no longer makes sense once Dad is home and the party is over. The party level hides these words while the party plays (item 1f in `levels/6-surprise/level.js`), but the map shows them again. This is for the design agent and the writer to decide.

These things were also seen in the pictures:

- In `levels/5-surprise-countdown/pictures/fc-endings-1366/ending-knew-25s.jpg`, Florence says Juno "has her hands on her hips", but Juno's hips are hidden by the table, so only her frown can be seen. Dad's speech bubble from the close-up window also lies over the lower half of Pia's face at the left. In `ending-knew-9s.jpg`, Florence's sentence about the hands on the hips is already in the band while Dad still says "Oh! My! What a surprise!"; `NOTES.md` says this order is meant.
- In `run-20261217-115700-straight-4-6-1366x768/019-5-result.jpg` and in the Mission Debrief (`024-6-debrief.jpg`), the sentence "Dad was surprised even though something was missing, because Nook held only 7 clues when he asked, and Nook tells at 12." leaves out "Dad" in "Nook tells at 12", unlike the label beside it ("Nook held 7 clues when Dad asked. Nook tells Dad at 12."). The writer may want to look at it.
- The title screen (`run-20261217-111808-straight-0-3-1366x768/001-0-title.jpg`, and `run-20261217-124420-closings/006-closings-new-game.jpg`) shows large plain white blocks, as on the other title screens in the cloud copy.
- Nothing else was cut off or covered in the contact sheets of the six runs.

## Impossible Inventions (after the repairs)

Impossible Inventions was repaired after its final checks, so it was played whole once more on 17 December 2026 at 1280 by 720, with its own `play.mjs` and new run names that begin with `rel-`. The three repaired games were played at the same time, one run per game, on a machine that another agent was also using. Nothing in the game, its words or its play script was changed.

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run=rel-a --from 0 --to 3` | yes | 0 | 0 | 33 |
| `--run=rel-b --from 4 --to 6` | no, it stopped in the closing | 1 | 0 | 13 |
| `--run=rel-b2 --from 6 --to 6` (the closing played again once, unchanged) | yes | 0 | 0 | 5 |

The first part passed with 114 pictures. The second part played Crash Test and Inventor Showdown to the end, and each came back to the yard map and was counted as played. It then stopped in The Prize-Giving: the script clicked the lantern, the ride did not start, and the script gave up after waiting 60 seconds for "Next" (`docs/redesign/concepts/impossible-inventions/game/pictures/rel-b/failed.jpg` still shows "One last ride. Click the lantern on your invention to send Pickle up to bed." with the lantern's ring waiting). This looked like the slow machine, because the notes already say that a click on the lantern while the level is still busy is ignored, so the closing was played again once with no change. In the replay the lantern started the ride after 15 seconds, the Mission Debrief, the three questions, the fact card and the photograph followed, and "Go to the world map" showed Impossible Inventions as done. Together `rel-a`, `rel-b` (levels 4 and 5) and `rel-b2` (level 6) are one whole play with no page errors. A child who clicks the lantern too early might also see nothing happen; whether the lantern should answer a click that comes too soon is for the builder to judge.

The levels' own checks found 1 thing in Crazy Brief and 2 in Idea Storm, 6 in Crash Test (five slow timings and "Run all four again" taking 22.4 seconds) and 3 in Inventor Showdown (two slow rides and a bubble over the ribbon when Fizz tied). These are the same kinds of findings as before the repairs.

These things were seen in the pictures:

- In `docs/redesign/concepts/impossible-inventions/game/pictures/rel-b2/017-L6-16-after-questions.jpg` and `018-L6-17-card.jpg`, the fact card still covers Florence's band, so her sentence is cut off at "Thank you. Those were…". This is the open fault of the shared discovery module.
- The title screen (`rel-a/L0/01-title.jpg`) shows large plain white blocks, as on the other title screens in the cloud copy.
- Nothing else in the contact sheets was cut off or blocked a child's way.

The contact sheets are `docs/redesign/concepts/impossible-inventions/game/pictures/rel-a/sheet.jpg`, `rel-b/sheet.jpg` and `rel-b2/sheet.jpg`, with the logs `rel-a.log`, `rel-b.log` and `rel-b2.log` in the same `pictures` folder.

## Smart Port (after the repairs)

Smart Port was played whole once more on 17 December 2026 at 1280 by 720, in the same way and at the same time as Impossible Inventions and Rescue Crew. The careless route was not run, because it is known to fail on the Port Board.

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run=rel-a --from 0 --to 3` | yes | 0 | 0 | 76 |
| `--run=rel-b --from 4 --to 6` | yes | 0 | 0 | 35 |

The whole play passed. The first part made 109 pictures and the second part 99. The last button said "Go to the map of the whole world", and the world map showed Smart Port as done. The levels' own checks found the opening's Marla (215 pixels) and Finn (151 pixels) below the brief's sizes, 7 overlaps of the frame or cards over the box in Container Sort, the strip over cranes B and C's rings once in Crane Scheduler, 4 overlaps in Hand-off Debugger (the panel over Tally's spanner twice, the tag over Lofty's hook and over Tally's bubble) and the large earlier picture over the strip and card in Port Rush.

These things were seen in the pictures:

- The repaired band in Agent Jobs is clear at 1280 by 720: in `docs/redesign/concepts/smart-port/game/pictures/rel-a/L1/18-try3-result.jpg` the three results sit in a row in Florence's band and "Change the jobs" and "Keep this team" stand inside the band.
- In `docs/redesign/concepts/smart-port/game/pictures/rel-b/L4/34-mended.jpg`, the whole picture is again dark navy with an empty band, as in the final check. The next picture, `L4/35-plug.jpg`, is normal. This is now the third whole play that catches this moment dark, so it may be a real dark frame after "Keep this change" and not only the slow machine; the builder may want to look at it.
- In `docs/redesign/concepts/smart-port/game/pictures/rel-b/L5/17-shift1-card-e7.jpg`, the middle picture of the card, "What Lofty did", is still an empty grey box.
- In `docs/redesign/concepts/smart-port/game/pictures/rel-b/L6/13-card.jpg`, the fact card still covers Florence's band and cuts off "Thank you. Those were…", as in the other games.
- The Mission Debrief (`rel-b/L6/02-debrief.jpg`) fits at 1280 by 720, and its sentences no longer touch the cards.
- The title screen (`rel-a/L0/01-title.jpg`) shows large plain white blocks, as elsewhere in the cloud copy.

The contact sheets are `docs/redesign/concepts/smart-port/game/pictures/rel-a/sheet.jpg` and `rel-b/sheet.jpg`, with the logs `rel-a.log` and `rel-b.log` in the same folder. The runs rewrote the tracked files `state.json` and `state-after-1.json` to `state-after-6.json` in that folder; the main session may want to put them back before committing.

## Rescue Crew (after the repairs)

Rescue Crew was played whole once more on 17 December 2026 at 1280 by 720, in the same way and at the same time as the other two.

| Run | Finished | Problems | Page errors | Minutes |
|---|---|---|---|---|
| `--run=rel-a --from 0 --to 3` | yes | 0 | 0, and 0 inside the frames | 40 |
| `--run=rel-b --from 4 --to 6` | yes | 0 | 0, and 0 inside the frames | 43 |

The whole play passed. The first part made 147 pictures and the second part 159. The closing's three questions moved on with "Next question", "Next question" and "Go on", the fact card was shown, the world map showed Rescue Crew as done, and coming back showed the valley map at night (hour 20.5). All fifteen discoveries of levels 1 to 5 were found. The levels' own checks reported nothing.

These things were seen in the pictures:

- The two repaired faults are gone. In `docs/redesign/concepts/rescue-crew/game/pictures/rel-a/L1/23-inspect-D.jpg` the close-up's caption "3 Pine Row 10:00" stands clear beside the round picture, and in `rel-b/L5/68-slip-evening.jpg` the count line "On time: 12 of 12. Late: 0." can be read in full.
- In `docs/redesign/concepts/rescue-crew/game/pictures/rel-b/021-L6-card.jpg`, the fact card stands over Florence's band, which is greyed and holds no sentence that can be read, as in the other games.
- The title screen (`rel-a/L0/01-title.jpg`) shows large plain white blocks, as elsewhere in the cloud copy.
- Nothing else in the contact sheets was cut off or blocked a child's way.

The contact sheets are `docs/redesign/concepts/rescue-crew/game/pictures/rel-a/sheet.jpg` and `rel-b/sheet.jpg`, with the logs `rel-a.log` and `rel-b.log` in the same folder.

## Before round 3

Before the third round was announced, Festival Frenzy and Operation Surprise had already been checked. Those runs are kept here as a record, but they describe the games before round 3 (for Festival Frenzy, the checks after round 3 are in the section above). Rocket Base was not run before round 3.

**Festival Frenzy, before round 3.** The whole play at 1366 by 768 passed in two parts, the first with 138 pictures in 37 minutes and the second with 87 pictures in 16 minutes, each with no problems and no page errors. The four routes at 1280 by 720 each passed with no problems, in 1, 1, 2 and 4 minutes. In the pictures, the counter "Places with nobody watching" in Go Viral! is crossed by the place label "110 here, room for 60" (`docs/redesign/concepts/festival-frenzy/game/pictures/fc-1366-b/L4/11-desk.jpg`, and the other desk pictures). Ines's result block is packed against the "Walk with Wren" button (`fc-1366-a/L2/16-result-ines.jpg`), the label "3 in 4 new" reaches the right edge (`fc-1366-a/L3/22-why.jpg`), and one picture is blank white (`fc-1366-a/L2/34-walk-wren-again-b.jpg`). The runs also rewrote the game's tracked `docs/redesign/concepts/festival-frenzy/game/pictures/state.json`, which the main session may want to put back before committing.

**Operation Surprise, before round 3.** The whole play at 1366 by 768 passed in two parts, the first with 44 pictures in 32 minutes and the second with 40 pictures in 28 minutes, each with no problems. The four routes at 1280 by 720 each passed with no problems, in 4, 2, 8 and 4 minutes. In the closings route the card stayed face down, and "Start a new game" showed the title with an empty record. In the pictures, nothing was cut off; the last clue card in the kitchen result ends about 8 pixels from the right edge.
