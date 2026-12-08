# The River at Dawn: builder's notes

This is the closing level of Wildlife Detective, built from `BRIEF.md` on the shared reserve and the level kit, with the shared Mission Debrief and recap quiz (`concepts/debrief/debrief.js` and `debrief.css`, used unchanged). Every word is a placeholder.

## How it plays

1. The child stands on the bank at dawn. The child is led along the river to four stops, clicking footprints to walk on. At each stop a big yellow ring shows the one thing to click. The heron, the kingfisher, Ripple the otter and her cubs, and the fish under the angler's float each greet the child. A dotted outline marks each one that the child found missing in the opening level, and the outline fills in when the animal returns.
2. At the jetty the family stands beside the ranger, and the view matches last spring's photograph from the opening.
3. The ranger hands over the notebook. It opens first at the Mission Debrief, a spiral notebook in the reserve's colours with three columns: what happened, the important trade-off and what you did. Each card is filled from the record, and a level the child did not play shows a dashed card that says so.
4. "Turn the page" opens the page of three slips (trout, otter and pike, or the answer the child stamped in The Case Board). The child drags each slip into a space. When the page is full, the left page reads it back in full sentences, saying which answers had evidence and which did not. Clicking a glued piece of evidence shows the rows again.
5. "Florence's three questions" asks the three questions from the plan, each with its evidence from the child's own record. They never block: a different answer gets the plan's hint and "Try again", and "Skip the questions" stands on every question screen. The first answers are kept in the record under `dawn.quiz`. After the answer Florence is looking for, a small thing happens on the river.
6. The ranger shelves the notebook in the Hide, the camera rises over the reserve with Power City pale in the haze, and the last button is "Go on" (or the words given by `?next=`). The level sends `{ wildlife: 'end' }` and then `{ wildlife: 'next' }` to the page that holds it.

## Time

A careful scripted play at 1280x720 takes about 75 seconds, with no reading time. A child who reads every sentence and thinks about the slips and the questions will take about six to seven minutes. The longest wait without an action is about 9 seconds (the shelving and the rise). There are 9 or 10 presses that only move on.

## Records and start addresses

- `?record=none` clears the record. `?record=poor` writes a record in which nothing was checked or visited. `?ready` or `?record=sample` writes a full record.
- `?at=` starts at a step: `s1` to `s4`, `jetty`, `book`, `full`, `debrief`, `q1`, `q2`, `q3`, `shelf` and `last`.
- The level writes `dawn: { greeted, quiz, slips, full, closed, readBack }` into `wildlife.v1`.

## Scripts

All run as `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <full path>` and find their files from their own location. The server uses port 8828.

- `play.mjs` plays the whole level with real mouse moves, clicks and drags. `--mode=careful` plays it properly; `--mode=careless` makes stray clicks, skips a greeting, drops a slip in the wrong place and skips the questions. Other options are `--size`, `--rec=full|empty|test|poor`, `--clicks`, `--framed` (inside a host page that collects the messages) and `--tag`. It prints a log, the counts, the decisions, the record and the time, and saves pictures in `pictures/play/<tag>/`. It is both the play script and the real-mouse script.
- `shot.mjs` renders single steps (`--wait`, `--rec`, `--q`, `--tag`).
- `sheet.mjs <folder under pictures> [columns] [width]` makes a contact sheet.

## What was checked

- Careful play, 1280x720, inside a host page: finished, both messages received, no page errors, answers [1, 0, 1].
- Careless play, 1024x768, test record: finished, questions skipped, no page errors.
- Careful play, 1366x768, empty record, two clicks: finished; every debrief card dashed; the read-back says "you had no evidence".
- Careful play, 1920x1080, full record: finished, no page errors.
- Single renders of the debrief and the questions with the full and the empty record, and of the shelf and the last picture.

## What was not checked

Sound and smooth movement (this was rendered, not watched), the level inside the joined game, and a real record from The Rescue Plan, which is not built yet.
