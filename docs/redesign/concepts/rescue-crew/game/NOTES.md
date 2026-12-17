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

## Round 2 carried out (the builder of the "Round 2" part of PROUD-PLAN.md, 17 December 2026)

Every "must" item was done. Of the "should" items, 7, 9, 10, 11 and 13 were done and 8 and 12 were not done; the reasons are in `QUESTIONS.md` under "Proud test, round 2". Where the plan gave a starting value with a range, only those numbers were changed and every picture was looked at. Pictures of single levels are in each level's `pictures` folder (folders starting `r2`), pictures of the rocket and the telescope are in `game/pictures/r2-i1*` and `game/pictures/r2-i2*`, and the whole play is in `game/pictures/r2w`, `r2w-b` and `r2w-c`.

1. Lanterns on the Hill. The rocket stand is 80 units tall with a red lamp at the top, the beam fades from white at the lamp to nothing, the people stand further back and nearer the middle, the children stand in front of Maple, a warm lamp lights the faces, and the people in the picture no longer cheer or wave. Done, but the face sizes the plan asks for (105 pixels for adults and 50 for children) are not reached inside the allowed range: Ife measures about 100, Bea 84, Ade and Dot 78, Albert 95, Tobi 36 and Lila 30. Every face is whole, no bubble covers a face, the fire and the crowd show between the groups, and the rocket stand rises above the roof. `game/pictures/r2-i1e`, `game/pictures/r2-i1g-1366`, `game/pictures/r2w-b/027-L6-end-hold-9.jpg`, `game/pictures/r2w-b/028-L6-end.jpg`.
2. The Big Snow. A strip of packed grey-blue snow with low banks runs along Bridge Road to the drift, the drift is one and a half times larger, a "Bridge Road" sign stands beside it, and the telescope view is moved by the third and last allowed step (3 units back and 3 up). When the two pictures are pinned side by side, "You saw" and Ife's bubble are hidden. Done. Mrs Pell's hut shows, and only the top of Snow Post 4 can be seen. `game/pictures/r2-i2d`, `game/pictures/r2-i2e-1366`, `game/pictures/r2-i2f-others`.
3. Resource Board. The facts and the mark stand in a column on the left wall, clear of the faces, with the "Still waiting" shelf below them; "As it stands" sits above the pieces when they are all still in the tray; the band holds the writer's sentence while the hour runs. Done. In the whole play a bubble from Scout's underside lies over part of "As it stands", as in round 1. `levels/3-resource-board/pictures/r2-b`, `levels/3-resource-board/pictures/r2-c/at=mark2.jpg`, `levels/3-resource-board/pictures/r2-d-1366/at=mark2.jpg`, `game/pictures/r2w/L3/06-place-start.jpg`, `game/pictures/r2w/L3/10-hour1.jpg`.
4. Override Room. The fact card's words and the stamp are smaller on the result and mark steps, so the mark has its own clear line. Done; the level's overlap check finds nothing in `brook-mark`. `levels/4-override-room/pictures/r2-a`, `game/pictures/r2w-b/L4/44-brook-mark.jpg`.
5. Triage Desk. The clock is smaller and higher while Maple looks through the glass, and Maple stands in the left pane. Done. The clock's figures sit from about 8 to 50 pixels from the top, clear of the round pictures. Maple's ears are at about 275 pixels. `levels/1-triage-desk/pictures/r2-b`, `levels/1-triage-desk/pictures/r2-d/at=mark.jpg`, `levels/1-triage-desk/pictures/r2-d-1366/at=mark.jpg`.
6. Crisis Command. The count cards moved up, so nothing runs through the count line; a soft pool of light lies by each place in the result; each station's late time stands under its lowest ring; the band holds the writer's sentence while the windows come on. Done. The pools are faint on this machine. `levels/5-crisis-command/pictures/r2-b/at=marks.jpg`, `game/pictures/r2w-b/L5/52-tower.jpg`, `game/pictures/r2w-b/L5/55-marks.jpg`.
7. Search Drone. The heat picture is three soft layers of colour, the window has three nested steps and the chimney three balls. Done, but at `heat-3` the chimney is outside the picture. `levels/2-search-drone/pictures/r2-c/at=heat_3.jpg`.
8. The Big Snow's plough in the ride. Not done (see QUESTIONS).
9. Tally's gauge has a band of three blues under its marks. Done. `game/pictures/r2w/L0/12-tally-1.jpg`.
10. White words on snow have a firmer dark edge in every level and on the valley map, and the glide after Crisis Command looks at the snowman on Mill Pond and the lit road lamps. Done. `game/pictures/r2w-b/011-game-glide-5.jpg`.
11. Search Drone. A label that would sit under a button moves under its ring. Done. `game/pictures/r2w/L2/16-over-3.jpg`.
12. Lanterns on the Hill's need cards in question 2. Not done (see QUESTIONS).
13. The writer's two sentences for the band (Resource Board while the hour runs, Crisis Command while the windows come on) are in, exactly as written.

Two more changes were asked for by the main session after the owner agreed to them. First, the sentences beside a tick, dash or cross in every mini-game's result are replaced by the writer's short names of the checks, exactly as written under "Proud test, round 2: names of the checks": "Urgent help first", "Sled in the right places", "People waiting", "Fair turns", "Using the evidence", "Help on time" and "Crews where needed". One picture of each was looked at, and each fits. Second, the Override Room's summary gives no count: it shows one of the writer's three sentences, chosen by how many answers followed the evidence. The sentence for all three fits on one line (`game/pictures/r2w-b/L4/47-summary.jpg`). The longest, for none, was put into the summary by hand for one picture: it wraps to two lines and fits, but it reaches within about 20 pixels of both edges of the screen (`levels/4-override-room/pictures/r2-b-sum0/at=summary.jpg`).

The whole play at 1280 by 720 ran in parts. The first part (`--run r2w`) played levels 0 to 2, and then the container restarted during level 3 and stopped it; its check lines for levels 0 to 2 were lost, but its pictures and the device's memory after level 2 were kept. The second part (`--from 3 --run r2w-b`) played levels 3 to 6, the world map and the map at night, with no page errors and no errors inside the frames. It reported one problem: in Crisis Command the play script waited 30 seconds for the result and the slow page was still on the tower step. The cause was not the wait but a fault of my own in round 2: when the band sentence for item 6 was added, a comment was put in the middle of a line in `levels/5-crisis-command/level.js`, so the code after it (the map's centre and the change to the result step) did not run, and the level stayed on the tower step during its result. The comment was moved to the end of the line; the play script is unchanged. A third part (`--from 5 --run r2w-c`) still ran the faulty code and is kept only as a record. The fourth part (`--from 5 --run r2w-d`) played Crisis Command, Lanterns on the Hill, the world map and the map at night after the repair, and ended with "no problems", no page errors and no errors inside the frames. The last whole play is therefore `r2w` for levels 0 to 2, `r2w-b` for levels 3 and 4, and `r2w-d` for levels 5 and 6. Its contact sheet, 306 pictures in order, is `pictures/r2w-d/contact-round2.jpg`.

## Final-check repairs (17 December 2026)

These are repairs of the things seen in the final checks (`docs/redesign/GAMES-7-12-FINAL-CHECKS.md`). They change no design or words. The proof pictures are in `game/pictures/final-repairs/`, one at 1366 by 768 and one at 1280 by 720 for each item.

6. Triage Desk, the close-up over the result card. When a round picture is opened large, the desk behind it was dimmed only lightly, so the close-up's caption ("3 Pine Row 10:00") and its slip stood on top of the Brook House result card's words, which could still be read. Behind the close-up the desk is now darker and softly blurred (`levels/1-triage-desk/level.css`, `.rc-overlay.rc-inspw`), so that nothing behind can be read and the caption stands clear. Pictures: `6-L1-inspect-before-1366x768.jpg`, `6-L1-inspect-1366x768.jpg` and `6-L1-inspect-1280x720.jpg`.
7. Search Drone, white words on bright snow. Some words on the picture (the stop times, "Checked", the pins' captions) had only a soft shadow, and the mark row had a thin one-pixel edge. Every white word on the picture in this level now has the owner's thin dark edge all round, drawn at full strength in eight directions with a soft shadow under it (`levels/2-search-drone/level.css`, last rule). Pictures: `7-L2-mark-1366x768.jpg` and `7-L2-mark-1280x720.jpg`.
8. Resource Board, the band's buttons near the right edge. Nothing was changed. Without the pointer over it, "On to the second hour" ends 16 pixels from the right edge at both sizes, like every band. In the final-check picture the play script's pointer was resting on it, and the shared hover rule (`pressable/pressable.css`, `scale: 1.06`) made it about 8 pixels wider on each side. Pictures: `8-L3-mark1-no-pointer-1366x768.jpg` and `8-L3-mark1-no-pointer-1280x720.jpg`.
9. Crisis Command, the discovery slip over the count line. The shared discovery slip stands at the top left of the picture for about six seconds and hid "On time: 12 of 12." While a slip stands there, the count line is now centred in the room to the slip's right and slides back to the middle when the slip has gone (`levels/5-crisis-command/level.js`, after the `cards` line, and one rule in `level.css`). Pictures, taken while the slip shows: `9-L5-result-slip-1366x768.jpg` and `9-L5-result-slip-1280x720.jpg`.
10. The world map with Florence's band empty. A child does see this, every time The Big Snow begins, and it was not repaired, because it is the shared arrival (`world/arrive.js`). While the clouds part and each finished town's tick pops in with a note, Florence says nothing and there is no button; her sentence comes when the arrival ends. With ten towns finished the arrival lasts 1.2 + 10 × 0.7 + 0.7 = 8.9 seconds on a normal computer (and longer here, where each frame may move it only a quarter of a second). The careless route took its picture 4 seconds after the level was ready, in the middle of the arrival; the whole play's `fc-1366-a/L0/02-map-arrive.jpg` shows the same moment. Whether Florence should speak during the arrival is a design question for the shared world map.

Not done in this pass: no level and not the whole joined game was played through again (other agents were using the machine); each repair was proved with single pictures of the level's own steps, at both sizes. Nothing was committed.
