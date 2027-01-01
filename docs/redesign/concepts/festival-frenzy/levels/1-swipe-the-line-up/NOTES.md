# Pick the Line-up: notes of the builder

## How to run it

Open `index.html` in this folder from a server that serves `docs/redesign`. `?at=` opens one step with the ready-made record: `page-1`, `page-2`, `round1`, `signal`, `takeback`, `jars`, `queue`, `why`, `fardoor`, `question`, `again`, `end`. `?speed=N` plays faster and `?next=<words>` names the last button inside the joined game.

`play.mjs` serves `docs/redesign` itself on port 8907 (or 8902, or any free port), writes to a new folder under `pictures/` each run and makes `sheet.jpg` there:

- the whole sample path at 1280 by 720: `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/1-swipe-the-line-up/play.mjs play-1 --back`
- single steps at another size: add `--size 1366x768 --at page-1,round1,why,question,end` after a new folder name.

## What the level does

1. The drummer is already playing on the turntable behind two instruction pages. Page 1 rings him; page 2 lets the child try with him, by a fling with the mouse or by the two rail buttons, and "Show me" plays a drawn pointer that carries him 150 pixels to the right and back without sending him off.
2. Round 1: ten acts, two of each kind, come from the wings one after another. A fling past 120 pixels, or "Not for me" and "More like this" on the rail, sends the act off; "Watch again" (twice at most) plays it once more; staying 8 seconds counts once. Marbles fly from the act into Tip's jars or hop out and roll away, and a token lands on "Your actions" for every action. Florence names each signal the first time in a held sentence, and the 8 seconds are not counted while words wait.
3. "Take that back" at the right end of the shelf undoes the newest action: marbles, token and act go back as they were.
4. After the tenth act Tip turns its jars to the child and Florence says which jar is fullest; "Let Tip choose what comes next".
5. Round 2: six acts chosen by `ground/tip.js` walk into the line in the wings, and the kinds that are not "for you" stand in the far door on yellow plates. After every action the line is made again from the jars. The rings round the jars and round the line open the why card; a figure in the far door can be called onto the turntable.
6. The question in the scene: Florence asks for a token that taught Tip its pick; a right token replays its marble slowly, any other token plays what it did. If every kind is still "for you", Marlo's shelf of ten actions and his queue of six food acts come in instead.
7. "Start again with empty jars" keeps a small picture of the jars and line of each try at the left, under "Jars you have filled", and plays both rounds again with 5-second tasters. "Finish" ends the level with Tip, Ines, Tariq and Wren, and "Play again" or the words of `?next`.

The record is the field `lineup` of `festival.v1`, as the brief describes it. The three discoveries are given in `openWhy` (`lineup.pattern`), after a called act has been 4 seconds on the turntable (`lineup.fardoor`) and when the kinds "for you" change after round 1 (`lineup.changed`).

## What was checked and what was not

- Every module was checked with `node --input-type=module --check`.
- Pictures of the steps `page-1`, `round1`, `jars`, `queue`, `why`, `fardoor`, `question`, `again` and `end` at 1280 by 720 were taken before the layout repair (`pictures/at-1/sheet.jpg`), and four steps after the first half of it (`pictures/at-2/sheet.jpg`). They showed the faults that the repair is for: Tip cut by the top and right edges, the far door's figures hidden behind Tip and their yellow plates hidden by the deck, the line in the wings packed tight, the called climber floating with her head out of the picture, and the closing visitors hidden.
- The second half of the repair (the turntable's true middle, Tip back on its crate outside the rail, the far door on its step, the line moved clear of the deck, all paths stepping on and off at the deck's edge on its far half) has **not been pictured**: the Mac's safety check refused the picture command, which is written in `../../HANDOVER.md`.
- **The whole play has never been run**, so the four counts, the four results that must come out, the record after a play, the discoveries the sample path makes, "Show me" and "Take that back" have not been proved in this level. No step has been pictured at 1366 by 768. `mouse.mjs` (the careless play and the hover check of section 6 of the builders' rules) has not been written.

## The four counts expected

From the brief: presses that only move on 3; decisions at least 16 on the sample path; the longest wait 3 seconds; the first action on the second instruction page. The play script prints them, but it has not been run.

## The proud test, round 1

1. **Is the level long enough?** I believe so from the brief's steps: two rounds of ten and six acts, the why card, the far door, the question and a second try make about seven minutes. But I have not played it through, so this is not proved.
2. **Does it need more activities or scenes?** No more than the brief gives. What it needs is for the existing steps to be seen working.
3. **Am I proud of it?** Not yet. The pictures I saw before the repair had real faults, and I have not seen the picture after it.
4. **Am I impressed by the experience a child will have?** I cannot say yes without seeing it. The pictures that worked were promising: the drummer large and grinning, the marbles in the music jar, the line of purple flags and the why card side by side.

## What is still wrong or not known

- The layout after the repair has not been seen; it may need small moves (the far door's four figures are close together, and Marlo may still cover the nearest act in the line).
- The whole play, the 1366 by 768 pictures and `mouse.mjs` are still to be done.
- The yellow rings round the jars and the line, and round the tokens in step 10, are drawn with a dark outline; they have not been checked against the rule that only one thing has the turning outline.
- The sentences the level makes from the jars beyond the brief's examples are listed in `../../game/NEW-WORDS.md` for the writer.
- `ground/discoveries.js` has the writer's sentences W55 to W57 and W70 to W72 for this level's three discoveries; they were put there before this round, as the ground's README asked, and the other twelve are still empty.

## The handover pass (15 December 2026)

The whole play was run on the MacBook after the owner approved the handed-over commands. The picture command of section 3 of `HANDOVER.md` was not run, because the whole play now pictures the same steps.

- The first runs (`pictures/play-1` to `play-4`) stopped on the second instruction page. Two faults in `play.mjs` were the cause, not the level. The waits were sent to the browser without an argument, and after the argument was given as `null` the wait after "Show me" passed in about 7 seconds (the cause is not proved, but every wait has passed since). The script's `ready()` also waited for the round's phase "play", while the child's first fling on the practice page happens in the phase "try"; it now accepts both. The script also prints the frames in one second and how long "Show me" took.
- The run `pictures/play-5` stopped in round 2: a press on "Not for me" opened the why card instead, because the clickable ring round the line in the wings lay over that button and over the shelf of tokens. The rail buttons, the shelf and the list of tries now stand above the rings in `index.html`, and the ring round the line now stops above the shelf and short of the act on the turntable (`level.js`).
- The whole play now passes with no errors: `pictures/play-7/sheet.jpg` (29 pictures, and the same in `play-6`). It printed these counts: 3 presses that only move on, 40 decisions, 13 presses on pages and held sentences, the longest wait 6 seconds and the first action on the second page. The record after the play: first jars music 5 and food 1 with a line of six music acts, last jars music 4 and every other jar 1, `called` true, 2 tries. The three discoveries were made (`lineup.pattern`, `lineup.fardoor`, `lineup.changed`). "Show me" sent no act away, "Take that back" put the Pottery Wheel back, and "Skip the instructions" was offered and worked on the second opening.
- The key steps at 1366 by 768 are in `pictures/at-1366/sheet.jpg`, with no errors.

What is still wrong, for the design agent:

- The ring round the line in the wings still passes behind "Not for me" on the screen. Presses now reach the button, but the button looks as if it sits inside the ring.
- In round 1, Florence's band looks empty in some pictures (`play-7/08-round1.jpg`, `21-start-again.jpg`) although the words are in the page; it looks like a fade caught half-way.
- After a second try in which every jar holds 1 marble, the end of round 1 says "Your fullest jar is music, with 1 marble." when no jar is fuller than another.
- In round 2 the line repeats the Main Stage's tuba player several times in a row once both new music acts have been shown (from `ground/tip.js`).
- With several tries kept, the list "Jars you have filled" grows down over Marlo's face (`at-1366/09-again-1366x768.jpg`).
- An act leaving to the left can lie across Tip's jars for a moment (`at-1366/03-round1-1366x768.jpg`).
- The longest wait was 6 seconds against the brief's 3. `mouse.mjs` has still not been written, so the careless play and the hover check have not been done.

## The engagement round (1 January 2027)

The act is now flung off the stage by hand (FF-1) and two rows of heads stand below the buttons (FF-2). The whole account is in `../../game/ENGAGE-NOTES.md`. The play script takes `--port=N`, waits up to five minutes for a slow page, and takes `--no-glow` for a machine without a graphics card.
