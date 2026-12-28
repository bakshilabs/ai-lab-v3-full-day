# Release check, group b: games 7 to 12 on the built site (28 December 2026)

Each game was played whole on the built site at 1280 by 720, on its straight route, with its own play script. No play script in the source folders was changed and no game file was changed. A small loader outside the repository made each script's server answer only from `games/ecotown/dist`, and wrote down missing files, page errors, and what the reveal, the choices and the replay question held.

After each play the finished game was opened once more on the built site with the record that the play had kept. That gave the pictures of the finished map, "My discoveries" and the replay question, which are in each game's `after` folder.

**How far this can be trusted.** An earlier helper played the first five games between 00:05 and 05:58 UTC. The site was built again at 11:56 UTC. All the files of these six games, and of the shared folders they use, are byte for byte the same in the built site and the source, and none of those source files changed after the plays began, so the plays still hold. Rocket Base's first play was cut off in its second part when the machine restarted (`rocket-base/`), so it was played whole again (`rocket-base-2/`). The machine has no graphics card, so nobody has judged smooth movement or sound.

**The same in all six games**

- The play reached the end, with 0 page errors, no file that failed to load, and "no problems" from the script.
- The reveal showed the game's own postcard, badge and career sentence, and the postcard turned over to its own fact and stamp.
- "Go on" and "Keep the postcard" both carry the turning outline. The page's own record says `press="next"` with the moving outline, and it is seen in the pictures. In Festival Frenzy the outline was not yet on "Keep the postcard" at the moment the postcard turned, and it was there at the next look, about a second later.
- The replay question says: "Do you want to play the whole mission again from the beginning? Your badge and your postcard will be kept." Its answers are "No, go back" and "Yes, play it again". "No, go back" returned to the finished game.
- The world map afterwards shows the game as "Finished".

## Festival Frenzy: passed

55.9 minutes. Postcard "Your Emblem Over the Festival Night" with the emblem the child chose, badge "Algorithm Explorer". Sheet: `festival-frenzy/sheet.jpg`.

- Fake Out!: the discovery message covers part of the top edge of the clip's window for a moment (`whole/L5/07-odd-marked.jpg`). Small.
- For You Festival: the row of small shoe marks on Ines's and Wren's cards runs on to a second line that touches the card's lower edge (`whole/L2/40-earlier-walk.jpg`). Small.
- While the replay question is open, Florence's band is empty.

## Impossible Inventions: passed

45.5 minutes. Postcard "An Invention Made for Pickle" with the invention the child built, badge "Inventor". Sheet: `impossible-inventions/sheet.jpg`.

- The Crazy Brief: the child's rule tickets hang close to the board, and the script says that one covers part of another (`whole/L1/15-fast-clipped.jpg`). The levels' own checks named 9 small overlaps of this kind in four levels; none stopped the play.
- Idea Storm: the white words "Ideas looked at" and "Thrown out" are hard to read on the pale tent (`whole/L2/21-hoist.jpg`). Small.
- While the replay question is open, Florence's band is empty.

## Operation Surprise: passed

66 minutes. Postcard "The Surprise That Stayed Secret", badge "Privacy Protector". Sheet: `operation-surprise/sheet.jpg`. This is the only one of the six that opens again on a card of choices: "Replay Mission", "My Discoveries" and "Go to the map".

- While the card of choices is open, Florence's band is empty (`after/1-finished-game.jpg`).
- The replay question opens on top of the card of choices, whose edge shows round it (`after/4-replay-question.jpg`). Small.
- Surprise Countdown: the large result picture covers the top edge of the four small ones, and the words "Sensor Vision is on" run under the timetable strip (`run-20261228-014653-straight-0-5/067-5-result-closer.jpg`). Small.
- The finished map still says "Click a gift tag with a yellow face to do that job", although every job is done (`after/7-house-map-finished.jpg`).

## Smart Port: passed

109.2 minutes. Postcard "Lights on the Water", badge "Port Coordinator". Sheet: `smart-port/sheet.jpg`.

- **Hand-off Debugger: the walking signs are hard to read.** "Walk forward", "Walk on to Beacon" and "Walk back along the tube" are white words on yellow (`whole/L4/06-gate.jpg`, `13-pad3.jpg`, `19-test-lt.jpg`). The level's own style (`levels/4-hand-off-debugger/level.css`, line 16) makes them brown wood with white words. The rule `.btn:not(:disabled)` in `smart-port/port/click.css`, line 18, paints them yellow and leaves the words white. This is not new: it is in the pictures of 21 December, so it is probably on the live site already.
- Hand-off Debugger: the discovery message covers the heading and the first line of what the message said, at the moment Florence speaks about that message (`whole/L4/19-test-lt.jpg`).
- Crane Scheduler: the white sentences about the ships lie across the orange cranes and are hard to read (`whole/L3/16-plan1-result.jpg`).
- The levels' own checks named 16 small overlaps in five levels; none stopped the play.

## Rescue Crew: passed

76.0 minutes. Postcard "The Night Everyone Was Reached", badge "Rescue Coordinator". Sheet: `rescue-crew/sheet.jpg`.

- **Override Room: on Tally's slip about Mill Lane, "Very sure" and its three dots cover the end of "10 minutes".** It stays like that through the whole case (`whole/L4/29-lane-source.jpg`, `55-lane3-result.jpg`).
- Override Room: the list of earlier answers has "The heater fuel reached Brook House at 15:25, in time." beside a red cross (`whole/L4/55-lane3-result.jpg`). The sentence and the mark seem to disagree; the design agent or the writer should look at it.
- Resource Board: after the first hour, the cards of Brook House and of the cricket pavilion and Orchard Farm lie on each other at the left edge (`whole/L3/14-picture.jpg`).
- Crisis Command: on one slip the round magnifier at the top right corner is cut off by the edge of the picture (`whole/L5/09-source-a.jpg`). Small.

## Rocket Base: passed on the second play

69.7 minutes. Postcard "The Morning Kestrel Flew", badge "Mission Safety Lead". Sheet: `rocket-base-2/sheet.jpg`; the pictures are in `rocket-base-2/run-1798459032125/`. The folder `rocket-base/` holds the play that was cut off.

- **Shake Test: the button "Run the long launch shake" is too small for its words.** The last word, "shake", is cut through by the button's lower edge (`L2/28-measure-pipe.jpg`).
- Navigation Malfunction: the white words of Tick and Compass, "Ordinary flight. Clear route..." and "On course.", lie across the bright rings and are hard to read (`L3/06-ordinary.jpg`, `16-three-dots.jpg`). The names under the three round instruments touch the instruments or the panel's edge.
- Abort Drill: the label "Pretend lift-off" lies across the clock at the right edge and touches the edge of the picture (`L4/26-first-escape-crane.jpg`).
- T-Minus 60: after the warning, the ring and pin round the wind board cover the "High" figure (`L5/29-pin-forecast.jpg`).

## What needs repair before release

Nothing stops a child from finishing a game. Three faults make words that the child needs hard or impossible to read, and each looks like a small change of style:

1. Smart Port, Hand-off Debugger: white words on the yellow walking signs.
2. Rocket Base, Shake Test: "Run the long launch shake" is cut off by its button.
3. Rescue Crew, Override Room: "Very sure" covers "minutes" on the Mill Lane slip.
