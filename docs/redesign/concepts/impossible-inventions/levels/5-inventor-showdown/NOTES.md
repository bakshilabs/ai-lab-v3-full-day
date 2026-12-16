# Inventor Showdown: builder's notes

## How to run it

Open `index.html` through a server at `docs/redesign` (the play script serves it on port 8908). `?at=<step>` opens one step with the ready-made record: open, ride1, requests, requests.1, requests.2, check, try, keep, change, defence, defence.1, tie, board, end. `?tune={"cam":{...},"place":{...}}` moves the cameras and the people, for checking only.

The play script: `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs --run=<name>`, with `--again`, `--return`, `--size=1366x768`, `--at=<steps>` and `--probe`. Each run writes to a new folder `pictures/<run>/` with a contact sheet `sheet.jpg`.

## What the level does

1. At 18:30 in the yard, the child's invention stands at the real tower. Ms Fizz opens the showdown in a speech bubble, and Florence asks the child to press the starter, which sits on a yellow plate at the invention's foot (a winch key, a launch cord or a starting handle, by the way up).
2. The ride plays as a six-second film: getting in (Pickle walks up the low step, or Gus lifts him in; Tin Pickle rides when the invention is not safe for Pickle), the ride up through a shower of rain, and the arrival at the loft door, with Mr Bao walking down his stairs when they are free. A photograph is taken at the telling moment and goes on the rail. Florence's held sentence says what happened.
3. The camera turns to the faces: Juno, Nan Dot and Ms Fizz in a row, Pickle on a low wall. Each has a request card over the head, worked out afresh from the invention as it now is. Two instruction pages explain the requests.
4. Each request can be checked against the brief (the brief swings, the broken rules gain a cross, the card says which rules) and tried on the tower ("Try this"), after which the child keeps the change or takes it off again. Rides after the first play at double speed. "Change a part myself" opens the Crash Dome's pegboard with one change at a time. "Add this rule" is offered when Nan Dot's request is about a rule that is not on the brief.
5. "This is my invention" starts the defence. Ms Fizz asks the inventor to tell the fair why. The child ties a ribbon, in the child's paint colour, from each request card that was turned down to the rule ticket or the photograph that answers it. A ribbon that does not answer slips and falls, with Florence's sentence; a knot unties a held ribbon. A request may be left unanswered, or the child goes back to the requests.
6. "Hear the result": the camera returns to the tower, a rainbow rises, the final ride plays at double speed, the judges' board fills line by line with a picture, the words and a mark, and a rosette is pinned to the name board ("Made for Pickle", "Meets its brief" or "Still in the workshop") with the speaker's sentence. Florence gives the closing sentence. "Go to the yard map" leaves; "Go back to the requests" returns.
7. The record field `showdown` holds the rides, the first ride, the tries, the ties, the unanswered requests, the newest six rounds, the final ride and the rosette. Kept changes are written to the shared build.

## Checks run

- Every script passes `node --input-type=module --check`.
- Single-step pictures at 1280x720 (`--at=open,requests` and `--at=check`) ran with no problems; the faces camera was set from them.
- The whole play was refused by the Mac's safety check (see HANDOVER.md, "Inventor Showdown"). The level has therefore not been played from start to finish, not at 1366x768, and not by the careless or return paths. The counts and times below are not yet measured.

## The four questions

1. **Is it long enough?** By design, yes: one ride, three requests that each can be checked and tried, the defence with at least two ribbons and the result make about eight to ten minutes. I have not measured it, because the whole play has not run.
2. **Does it need more activities or scenes?** No new ones; the brief's activities are all built. What it needs is to be played and repaired.
3. **Am I proud of it?** Not yet. I cannot be proud of a level I have not seen played through. The two pictures I have seen look right, but the ride film, the ribbons and the judges' board have never been looked at.
4. **Am I impressed by the experience?** Not yet, for the same reason.

## What is still wrong or unknown

- The level has not been played whole; faults in the ride film, the defence's ribbons, the judges' board and the rosette are likely and unknown.
- In the tower view Nan Dot and Pickle are much smaller than the brief asks (QUESTIONS.md, 63).
- Ms Fizz stands larger than the other two in the faces view.
- Several sentences are forms made from the brief's examples (game/NEW-WORDS.md, Inventor Showdown).
