# The engagement round in Impossible Inventions

Built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.8 and 2.19, with the shared pieces in `docs/redesign/concepts/engage/` as they are. No shared file was changed and no sentence was written or changed.

## What was built

| Item | Where | What it does now |
|---|---|---|
| II-1, parts bolted on | `levels/3-frankenstein-builder/level.js`, `scene.js` | A dragged part hangs behind the pointer and leans with the movement. The balloons are light and the tin tub is heavy. The places that suit the part pull it in. When it is fitted there is a clunk, sparks at its place, and a shake of the stand of two degrees for 0.3 seconds. A part that is let go elsewhere goes back to its plate. Clicking the part and then the place still works and ends in the same way. |
| II-2, working controls | `levels/4-crash-test/level.js` | The lever is pulled down, the key is wound two whole turns, the knob is turned to its stop and the tap is turned a quarter turn. A plain click, or a press of the keyboard, makes the whole movement. The test that follows is the same test and never depends on how the hand moved. |
| II-3, time slows | `levels/4-crash-test/level.js`, `scene.js` | When the egg leaves its cup in the ride test, time runs at a third until the egg lands on the glass (0.8 seconds before the review), with a breath of quiet. It does not happen in "Test everything", which plays fast. |
| II-4, the prize | `levels/5-inventor-showdown/level.js`, `scene.js` | A drum roll of two seconds with the music silent while the light rests on each person on the stage and then on the invention, a breath, and then the bell and the rosette, red and cream streamers from both sides, and a wave of raised arms. Nothing has the travelling outline for three seconds after that. |
| II-5, Popper | `levels/0-opening/level.js` | The lever is pulled down by hand or by a click. Popper rattles for half a second, is quite still, and then the capsule comes out with a puff. On later pulls the steps lie over one another. |
| II-6, the cord | `levels/3-frankenstein-builder/level.js`, `scene.js` | The cord is pulled down by hand or by a click, springs back with a twang and a little chalk, and the drawing begins. |
| The music | `yard/tune.js`, `game/game.js`, levels 1, 3, 4, 5 and the workshop's dome | The music is at stage 0 in the opening of a new game until the first press, at 1 after that, at 2 from two finished levels, and at 3 from four, in the ending and at the prize. It dips before each test, is brighter after the best result of Crazy Brief, Frankenstein Builder, Crash Test and the Showdown, and is silent for half a second before the postcard. |

With less movement asked for, the shared pieces decide what stays: there is no slow time, no shake and only a few blocks.

If a child does nothing, the handle that is the most likely next press shows its movement once in a while and nothing else happens. A handle never works by itself, as before this round.

## Where the plan did not fit the code

- Only the child's invention stands on the Showdown's stage, so the light rests on the people first (question 1 in `QUESTIONS.md`).
- The slow time ended before the egg landed. This was repaired after the review (see "Review repairs").
- Popper's stillness is 0.3 seconds and not a quarter of a second (question 3).
- Idea Storm has no best result, so it has no brighter music (question 4).
- The sparks in Frankenstein Builder are blocks on the page and not in the scene, because in the scene they were hidden inside the parts.

## Checks

- `engage.mjs` beside this file plays each item with a real mouse. Its pictures and the contact sheet are in `pictures/engage/`.
- Every item passed with the normal setting and with less movement asked for, except that the lever, the key and the tap were not turned with less movement asked for. The knob was.
- The same plays were run on a copy of the game from before this round. For every item the result and the saved record are the same as before.
- The whole joined game was played twice at 1280 by 720, and both plays ended with no page errors. The pictures are in `pictures/engage-whole-2/`. The second was run after the last change to the code.
- The plays of levels 0, 1, 3, 4 and 5 have no page errors. Their own time limits are still reported as too long in Crash Test and the Showdown. Crash Test's are also reported for the copy from before this round, which was played on the same machine (the four tests in a row took 18.2 seconds before and 18.6 seconds after, against a limit of 11). In the Showdown the old copy also went over the limit for the first ride; its result took 22.4 seconds, against 21.5 seconds now.
- In the second whole play, Crazy Brief's own check once found a paper slip over a rule ticket while the slip was moving. It was not found in the other two plays. Idea Storm's own script found two things in both plays; that level was not changed in this round.
- Two checks in the play scripts were changed. In Frankenstein Builder a carried part may now be up to 90 pixels from the pointer, because it hangs behind it. In Crash Test the script waits for the test to begin, because the handle moves first. Levels 0, 1, 3, 4 and 5 also take `--port=`.
- A click on a control of the Crash Test starts its test 0.35 seconds later than before, and 0.8 seconds later for the key, because the handle makes its movement first.

## What a person must judge

- Whether the lever, the key, the knob, the tap and the cord feel right in the hand, and whether two turns of the key are too many.
- Whether the sounds are pleasant together: the clunk with the part's own sound, the twang, the two seconds of drum roll, and the bell after the silence.
- Whether the stages of the music can be heard, and whether the dips are noticed without being disturbing.
- Smooth movement. This machine draws one or two pictures a second, so movement was only seen as single pictures.

## Review repairs

These repairs answer `docs/redesign/engagement/review/REVIEW-B.md`, section 5. No sentence was changed.

- During the ride (II-3) the result cards slide up out of the picture, the egg is three times larger while it flies, and time runs at a third until it lands on the glass, which takes about 2 seconds.
- The rosette (II-4) can now be seen. It covers no face. Its place was changed again at the second look, below.
- When the drum roll starts, the clipboard with the brief goes and Florence's band is emptied. The clipboard stays away until the child goes back to the requests.
- The streamers are two and a half times larger and start at both edges of the picture. The discovery card and the speech bubble come 1.5 seconds after the rosette. A press before then does not lose the discovery.
- The light on the people, the stillness of 0.3 seconds and the quiet music in Idea Storm stay as the review recommends.
- **Found on the way and not changed:** the judges' board (`.ss-board` in `levels/5-inventor-showdown/level.css`) is hidden by the same kind of rule that hid the rosette, so the child has never seen its lines fill in. Showing it puts a large sheet over the right of the picture, so it needs a design decision.
- Left as they are, because the review gives no exact change: the sparks at a bolted part, the size of the carried balloons, the cord at the edge of the picture, the size of the lever's knob, the title over the first result card, and the raised arms of the people watching.
- Second look (2 January 2027, `SECOND-LOOK-AB.md`): the rosette hangs at the right-hand end of the name board. It is 150 pixels to the right of the board's middle and 25 pixels above it in a picture 1280 pixels wide, and both grow with the width. The file asked for 135 pixels to the right, but the rosette then covered the last letter of the name. Now the whole name can be read, no face is hidden, the whole ribbon is in the picture, and the speech bubble is clear of the rosette by about 6 pixels. Pictures: `4-prize-b.jpg`, `4-after.jpg`, `4-prize-b-1366.jpg` and `4-after-1366.jpg`. `engage.mjs` takes `--view 1366x768`.
