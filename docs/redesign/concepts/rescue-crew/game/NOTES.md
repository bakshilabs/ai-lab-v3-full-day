# Rescue Crew, the joined game: notes

These notes were written on 16 December 2026 by the builder who repaired the joined game in the cloud copy, after the MacBook's whole play stopped with "the level 1-triage-desk did not open in the game". Nothing in the design, the words or the look was changed.

## How to play it

Serve `docs/redesign` and open `concepts/rescue-crew/game/index.html`, or let the play script serve it:

```
NODE_PATH=$(npm root -g) node docs/redesign/concepts/rescue-crew/game/play.mjs --run <new name>
```

The header of `play.mjs` lists its flags (`--from`, `--to`, `--size`, `--back`, `--careless`, `--questions`, `--closings`). Every run writes to a new folder under `pictures/`, with `sheet.jpg` holding small copies of every picture in order. In the cloud a whole play from level 0 to the world map takes about 97 minutes; on the MacBook it is many times quicker.

## Why level 1 did not open

The valley map ignores clicks for 600 milliseconds after it settles (`guardUntil` in `game.js`), on purpose, so that a click meant for the level that has just closed does not open another one. The play script waited only until the valley map had settled and then pressed the signboard. On the MacBook the picture and the check before the press take less than 600 milliseconds, so the press fell inside that moment, was ignored, and the script then waited three minutes for a level that had never been asked for. Rocket Base's script waits three seconds before it presses, which is why it passed.

The repair: `game.js` now tells the play script whether the guard is still on (`window.game.guarded`), and the script's `homeReady()` waits until it is off. The game itself behaves exactly as before.

## Other repairs to the play scripts (waiting properly, no check removed)

On this slow machine several fixed waits ended before the picture had finished moving. Each was changed to wait for the thing itself, with the same check afterwards.

1. `levels/0-the-big-snow/play.mjs`: the waits for the night and for the tower room after the ride were 15 seconds each and are now up to 150 seconds.
2. `levels/2-search-drone/play.mjs`: the hold that brings Scout low was a fixed 1.9 seconds; it is now held until Scout is low (at most a minute). After "Show me" the script now waits until the demonstration has ended before it checks that Scout went back up.
3. `levels/4-override-room/play.mjs`: after "Show me" the script now waits until the demonstration has ended before it checks that the handle is back in the middle.
4. `game/play.mjs`, the closing: after another answer the questions offer a quiet "Go on" as well (the questions never block), and the script took that for the settled way on and left question 1 unanswered. It now goes on only once the answer Florence meant shows. It also waits until the fact card has finished turning face up before it presses "Keep the card", because while the card is still edge-on the middle of the button is not under the mouse.

## What was played in the cloud copy (1280 by 720)

- Run `c7`, the whole game from a new game to the world map and back to the valley map at night: all seven levels opened from their signboards, each came back to the valley map and was counted as played, the closing's last press went to the world map with `?from=resc`, the world map showed Rescue Crew as finished, and coming back showed the valley map at 20.5 hours. There were no page errors and no errors inside the frames. The run found one problem: Override Room's own checks found four things (see below). Its contact sheet is `pictures/c7/sheet.jpg`.
- Route `--back` (`pictures/r-back/`): Triage Desk opened again from the valley map, offered "Skip the instructions", and the round map button led back to the valley map. No problems.
- Route `--careless` (`pictures/r-careless/`): no problems, but it proved little, because after a finished game no signboard is locked and the first played signboard is the opening, so the round map button was not pressed in the middle of a level. It should be run on a game part-way through.
- Route `--questions` (`pictures/r-questions/`): "Skip the questions" at the first question worked. No problems. There was no fact card on that visit, because the card had already been kept in the whole play.
- Route `--closings` (`pictures/r-closings/`): the closing with no discoveries, "My discoveries" on the valley map, and "Start a new game", which showed the title screen again with the record and the finished steps cleared. No problems.
- A second play of Override Room alone (run `c8-level4`) showed that the repaired wait after "Show me" passes; the overlap lines below were still to come when these notes were written.

## What is still wrong or unproved

1. Override Room: the overlap check finds the source card over the top edge of the "Look first" plate of the lever (pictures `L4/16-slip-link` and `L4/17-bridge-source` in run `c7`), and the "Look first" plate over the words "Your answer fitted the evidence" (`L4/44-brook-mark`), by a few pixels each time. The MacBook's play of the level did not find them, so they may come from the fonts on this machine. They were not changed, because moving them is a matter of the level's layout; the main session should look at the same pictures from the MacBook.
2. Search Drone: while Scout is low over a mark, Florence's band is empty (for example `L2/13-low-4`), although the rules ask for the band or a bubble always to hold the sentence of the moment. The script only logs this. A sentence would have to come from the writer.
3. The valley map's check of "the next press" sometimes reads no turning outline just after the map settles (for example after Resource Board and after Crisis Command in `c7`); before each signboard press it always read exactly one. This is most likely the moment before the pressable module's next update (every 260 milliseconds) on a slow machine.
4. Nothing was checked at 1366 by 768, and the whole play has not been run again on the MacBook since these repairs.

## Round 1 carried out (the builder of PROUD-PLAN.md, 16 December 2026)

Every "must" item was worked on; of the "should" items, 9, 12 and 29 were done and 5, 16, 17, 22, 25 and 26 were not reached. Where an item could not be built exactly as written, the reason is in `QUESTIONS.md` under "Proud test, round 1". Pictures are in `game/pictures/` (folders `w-round1` and `w-round1b` are the whole play; the others are single pictures).

1. Tally's face is a gauge with no figures (`valley/machines.js`). Done. `w-round1/L0/12-tally-1.jpg`, `w-round1/L4/03-bridge.jpg`.
2. Florence's band never grows: the mark step shows the sentence about the dashed rings alone, or the result alone, in levels 1 to 5; Resource Board's "Compare two plans" moved onto the picture. Done. `w-round1/L1/22-mark.jpg`, `w-round1/L3/13-mark1.jpg`, `w-round1/L4/14-bridge-mark.jpg`, `w-round1b/L5/55-marks.jpg`.
3. Telling words lose their boxes (The Big Snow's "You saw", Crisis Command's count cards, Resource Board's facts). Done. `w-round1/L0/27-result-2.jpg`, `w-round1b/L5/54-result.jpg`.
4. The telescope looks along Bridge Road at a drift. Done, but it may not read as a blocked road (QUESTIONS 2). `w-round1/L0/22-photo-bridge.jpg`.
5. The plough in the ride (should). Not done.
6. The table fills the picture (camera raised and nearer). Done; the mark and facts now lie over part of Bo's face (QUESTIONS 3). `w-round1/L3/09-ready.jpg`.
7. The five pieces can be told apart: larger marks inside the tiles and the writer's five names under them. Done, with 74-pixel tiles, not 88 (QUESTIONS 1). `w-round1/L3/09-ready.jpg`.
8. Nothing lies on anything in the result: the mark and facts stand above the cards; the level's overlap check now includes them. Done. `w-round1/L3/13-mark1.jpg`, `w-round1/L3/21-mark1b.jpg`.
9. "Still waiting" shows only when somebody waits (should). Done.
10. Crisis Command's night: rings on stalks, windows lit one by one, camera nearer. Done in part: the places fill about 290 to 870 pixels, not 80 to 1200 (QUESTIONS 4). `w-round1b/L5/54-result.jpg`, `w-round1b/L5/55-marks.jpg`.
11. The tower's clock above "Let a quarter of an hour pass". Done: the clock's white frame stood in front of its face in the valley file and hid it; the frame was moved behind the face. The figures are about 23 pixels high at 1280 by 720. `pictures/p11-c/`, `w-round1b/L5/05-station.jpg`, `w-round1b/L5/16-quarter.jpg`. Not pictured at 1366 by 768.
12. The flag on a room with a slip is a pale blue dotted flag 60 pixels high (should). Done. `w-round1b/L5/05-station.jpg`.
13. Florence's marking in the closing's questions is dark ink with a teal line under it. Done. `w-round1b/014-L6-q2-answered.jpg`, `w-round1b/016-L6-q3-answered.jpg`. `quiz-check.mjs` was not run (it is not written; see the earlier notes).
14. The last pictures are close to faces. Done in part (QUESTIONS 6): the job signs stand at the foot of the far picture; Ife's face is about 160 pixels while she speaks of the rocket stand; the good night shows four whole faces of 120 pixels or more. In the whole play, the lanterns raised in the cheer still stand in front of the near camera during Ife's words. `w-round1b/019-L6-end-hold-9.jpg`, `w-round1b/020-L6-end.jpg`.
15. Captain Ife faces the child in the arrival (face about 150 pixels), nobody near the camera shows a square back, and Maple lies by the fire with her head turned to the camera. Done. `w-round1b/006-L6-arrive.jpg`, `w-round1b/007-L6-book.jpg`.
16. The beacon's beam (should). Not done.
17. The need cards' pictures in question 2 (should). Not done.
18. The valley map: camera 1.5 times nearer, names 6 pixels above each turning outline; no name touches a name, a board or a button in the seven map pictures at either size or at night. Done (QUESTIONS 7). `pictures/p18-c/`, `pictures/p18-d/` (1366 by 768), `w-round1b/022-game-map-at-night.jpg`.
19. `game/play.mjs` now holds each glide at its mark for the picture. Added; it was used only for Crisis Command's glide in this play (`w-round1b/003-game-glide-5.jpg`), because the first part of the play had started before the change.
20. Triage Desk's result in one column (round pictures 118 pixels, starting under the discovery slip). Done. `pictures/p20-b/`; the whole play's `w-round1/L1/22-mark.jpg` shows the 124-pixel version, whose round pictures lay under the discovery slip in `result-2` and were then made smaller.
21. The barn's round picture shows Farmer Wyn before the barn. Done. `w-round1/L1/22-mark.jpg`, `w-round1/L1/29-result-2.jpg`.
22. The morning through the glass (should). Not done.
23. Search Drone's labels: 16 pixels, weight 700, kept 12 pixels inside the picture and clear of the map button and Juno. Done. `w-round1/L2/07-fly.jpg`, `w-round1/L2/16-over-3.jpg`. Not pictured at 1366 by 768.
24. Florence's band while Scout is low holds the writer's sentence. Done. `w-round1/L2/13-low-4.jpg`.
25, 26. The heat picture and Scout's colour (should). Not done.
27. The Override Room's wall clock is moved left and shows the whole time. Done. `w-round1/L4/03-bridge.jpg`.
28. The source card stays 12 pixels above "Look first" and the mark sentence stands 12 pixels above it. Done, but in the third decision the mark sentence lies over the fact card and the stamp (QUESTIONS 5); the level's overlap check reports this in `brook-mark`.
29. Ife's face is whole: the slip and the links stand 70 pixels further left (should). Done. `w-round1/L4/03-bridge.jpg`.

The whole play at 1280 by 720 ran in two parts, because the first run was stopped at the two-hour limit in Crisis Command: `--run w-round1` (levels 0 to 4 and the start of 5) and `--from 5 --run w-round1b` (levels 5 and 6, the world map and the map at night). The second part ended with "no problems", no page errors and no errors inside the frames. The first part reported two problems: the discovery slip covering the top of the round pictures in Triage Desk's `result-2` (repaired afterwards, see item 20) and the overlap in Override Room's `brook-mark` (item 28). The contact sheet of both parts is `pictures/w-round1b/contact-round1.jpg`.
