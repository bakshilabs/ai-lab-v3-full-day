# Frankenstein Builder: notes from its builder (15 December 2026)

## What is built

The level is `index.html`, `level.js`, `scene.js`, `chalk.js` and `level.css` in this folder, built on the shared yard, the level kit and the shared instruction, discovery and pressable modules, with the conventions of levels 1 and 2. It follows the steps of its brief. Nan Dot lowers Sandbag Pickle (a sandbag with a stencilled "9") into the sling of the build stand, and one run of four instruction pages follows, with "Back", pointing rings round the pegboard, the places on the stand and the dial, and a "Show me" on the third page that drags the first way up to the socket and back. The child then drags parts from the pegboard to the stand, or clicks a part and then its place: a way up into the copper socket, a seat into the cradle, and up to three extras onto the brackets. The weight dial and the line under it follow every change, the stand sags and creaks when the weight passes the copper peg, and small yellow tags on the joins open cards with a moving picture and one sentence. Pulling the cord plays the invention as a chalk drawing that tries the chalk tower, and the chalk lines "Lifts him", "He fits", "Where it goes" and the box "Not tested yet" write themselves, five seconds the first time and at double speed after that. Each try leaves a small tab under the board (the last four), and a click shows that try again on a slate beside the board. "Name my invention" brings down a wooden name board with two reels; "Wheel it to the Crash Dome" writes the record field `build` (way up, seat, extras, name, tries, `first` and `last`), Juno and the stand roll out through the door, Nan Dot has her last word, and Florence says what the child made and where its parts came from. The three discoveries `build.inspect`, `build.test` and `build.revise` are awarded once each. "Fetch more parts from the tent" goes to Idea Storm and keeps the stand for the return. Juno's three remarks come once each. Every step and every instruction page opens alone with `?at=`, and `?parts=` puts any invention on the stand.

`play.mjs` plays the brief's sample path with the real mouse (drags and click-then-click), with `--again`, `--return`, `--size=1366x768`, `--at=` for single steps and `--pairs` for a sheet of all 36 pairs of way up and seat.

## How far it was seen

Only single steps were seen in pictures (the first instruction page, the fit step, the heavy step, the open tag, the first chalk try and a second try), and the layout was changed four times from them. The Mac's safety check then refused a picture command (see `../../HANDOVER.md`), and by the rules no further pictures were made. Everything after that, including a higher camera, Nan Dot's lower stool, the upright tabs of earlier tries, the bubble placing, the seat's ring that follows the seat and the extras' pictures in their rings, was done in code only and has not been seen. The whole sample path, the run at 1366 by 768 and the sheet of 36 pairs have never been run. The commands for the main session are in `../../HANDOVER.md`.

## The four questions

**Is the level long enough?** I believe so, but I have not seen it played whole. By its design a straight play has four instruction pages, about ten decisions, three pulls of the cord of five, two and a half and two and a half seconds, a name and a roll-out, which should take a child six to ten minutes. That has not been timed.

**Does it need more activities or scenes?** Not more activities. The brief's activity (fitting, weighing, checking joins, trying on paper and comparing tries) is all there. What it may need is polish of the scene it has, which only pictures can show.

**Am I proud of it?** Not yet. I am pleased with the parts I saw working: the stand, the dial that follows the weight, the tags and the chalk lines read clearly and the numbers agree. But I cannot be proud of a level whose final layout and whole play I have not seen, and the last pictures I saw still had faults that I have tried to repair in code only.

**Am I impressed by the experience?** Not yet, for the same reason. The pictures I saw were busy at the right edge, where the chalkboard, Nan Dot and the tabs of earlier tries meet, and I do not know whether my last changes cleared it.

## What is still wrong or unknown

- Nan Dot is shorter than the brief's 300 pixels (see `QUESTIONS.md`, item 37), and whether her head now shows below the chalkboard and clear of the tabs has not been seen.
- The full sample path, `--again`, `--return`, the 1366 by 768 screens and the sheet of 36 pairs have never been run, so faults in the play script or the level may still be found by the first run.
- The joins of all 36 pairs of way up and seat come from `yard/parts.js` and have not been looked at in this level.
- Juno's "Too heavy!" bubble covers the lower part of the brief card until the child's next press.
- When the name board is down, a fitted part cannot be sent back to the pegboard until the board has gone (`QUESTIONS.md`, item 44).
- The level's title still showed faintly at the top of the picture three and a half seconds after the page opened in the single-step pictures; it is drawn by the shared kit and was not changed.
- The sentences listed in `../../game/NEW-WORDS.md` under this level are placeholders made from the brief's examples and wait for the writer.

## Handover pass (15 December 2026)

The handed-over plays `r1`, `r1-1366` and `r1-pairs` were run; `r1-again --again --return` was not run. `r1` played to the end with the record and the three discoveries right, and reported 11 problems. Repairs, without changing the design: Juno's bubble now stands above the brief card (a second, lower `z-index` was removed from `.ii-bub`); the play script waits 4 seconds after "Show me", which takes about 3.4 seconds (the check itself is unchanged); the top card moves onto the brief card when it would cover a ring or tag; the "Way up" label stands above its ring; the join tag keeps clear of the seat ring and the seat label hides while it shows; the dial hides while the name board is down. Round `r3` played to the end with 7 problems left (`pictures/r3/sheet.jpg`): the place label over "Way up" in two pictures, and the filled seat ring's square box touching the join tag. `r1-1366` and `r1-pairs` (36 pictures, `pictures/r1-pairs/sheet.jpg`) reported no problems.

Still wrong, seen in the pictures and left for the designer: Nan Dot's head is hidden behind the chalkboard (a trial with her placed elsewhere still hid it); the cord handle's turning outline is cut by the right edge; at 1366 by 768 the tag card and Juno's bubble overlap over the brief card; in the pairs pictures the cards and Juno's bubble at the left edge are cut ("he tent", "e kennel pod"); the level's title still shows faintly in the single-step pictures.
