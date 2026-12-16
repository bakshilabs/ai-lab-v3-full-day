# Crash Test: the builder's notes (15 December 2026)

## What the level does

The child stands in the Crash Dome with Gus, Nan Dot, Juno and Pickle. Their invention hangs in the practice rig, and their brief card hangs at the left. Gus shows Tin Pickle, the wind-up test dog with an egg for a back, and Florence says that Nan Dot will not put Pickle in until the invention has passed four tests. Four paper plates hang along the gantry, one for each test.

The child starts with the weigh-in lever. The crane lifts Tin Pickle and the invention and the dial shows the weight against what the way up can carry. The other three controls stay under a flap until the weigh-in has passed. Then the child runs the ride with the big clockwork key, the wriggle with the knob, and the rain with the valve wheel. Each test plays as a short film in the dome, and its plate fills in order: a picture, the sentences, and then the mark. In the ride, the egg, Tin Pickle's ears and Gus on the stairs give three readings. When a reading fails and its rule is not on the brief, the plate offers "Add this rule". If the child shuts the rain wheel during the rain test, Florence says the rain has to fall for the whole ride.

On the sample invention the rain fails, and Nan Dot and Gus each say a held sentence. Florence then offers "Watch it again slowly". The replay has a film border and a scrub bar with a handle; a practice page teaches the handle, with "Show me". The child finds the moment it went wrong and clicks the part that failed. A wrong part gets a hint ("The rope held in the rain..."), and the right part gets the label "Failed in the rain", a card that says what went wrong, and a discovery. Nan Dot then hands over her umbrella.

"Change one part" opens the change view, close to the invention, with the spares wall beside it. One part may be changed at a time. When the child fits the umbrella in place of the strap, every plate says "Not tested since your change", and "Run all four again" runs the four tests together at double speed. When all four pass, the invention gets a "Tested" tag and the child takes it to the tower. The record field `crash` is written as the brief says, with three more fields (see QUESTIONS.md, item 52), and the three discoveries are given.

## The four questions

**Is it long enough?** Yes, for a straight play. The sample path takes a little over a minute of pictures in the play script, and a child who reads, watches each film and tries the replay will take about seven to ten minutes. A careless child who changes the wrong parts will take longer, because every change sends them back to the tests.

**Does it need more activities or scenes?** No. The level already has four different tests, a replay to search, and a change view. More would make it longer than its share of the hour.

**Am I proud of it?** Not yet fully. The tests are lively and the plates read well, and the last whole play (run `r3`) passed every check of the play script with no problems. But the careless play (`--again`) still failed when I last ran it, because two part rings lay on top of each other. I wrote a fix, and it has not been played, because the Mac stopped allowing my commands (see HANDOVER.md). I would be proud of it once that play passes.

**Am I impressed by the experience?** Mostly. The rocket boosters firing Tin Pickle into the net, the fried egg on the glass, and the rain soaking the cardboard roof are fun to watch, and the replay makes finding the failure feel like detective work. What weakens it is the crowding at the top of the picture, where the plates, the brief card and the speech bubbles compete for space.

## What is still wrong

1. The last changes to `level.js` (rings pushed apart, bubbles kept off the controls, the card of what went wrong placed to the right of the rings, one address for each "Add this rule" button) have not been syntax-checked or played. The commands to run are listed in HANDOVER.md under Crash Test.
2. The careless play adds the rule "gentle" instead of "quiet", because the change to `play.mjs` was refused. This is a fault in the play script, not in the level.
3. In run `r3-again2`, a speech bubble covered the Rain control during the careless ride, and clicking the rocket boosters hit the kennel pod's ring. Both have a fix in the unplayed code.
4. The key screens at 1366 by 768 have not been played since the first round.
5. The rings of the parts are placed in `level.js`, because the matching edit to `scene.js` was refused.
6. Presses on instruction pages and held sentences are 14 in a straight play against the brief's 9 (QUESTIONS.md, item 61).
7. Gus is cut by the bottom of the picture from the chest down (QUESTIONS.md, item 55).
8. Several sentences are still missing and use the nearest written sentence (game/NEW-WORDS.md, Crash Test).

## Handover pass (15 December 2026)

The handed-over syntax check of `level.js` failed: the new ring code declared `gap` a second time in the same function. It was renamed `ringGap`, and the check then passed. The handed-over plays `r4`, `r4-again`, `r4-return` and `r4w` were run. `r4` played to the end with the record and the three discoveries right and one problem, most likely the weigh-in taking longer than its limit on a busy machine; the next round `r5` played to the end with no problems (`pictures/r5/sheet.jpg`). In the careless play `r4-again`, clicking the rocket boosters now gives the label and "Change one part", but the label "Failed in the ride" lay over the kennel pod's ring and touched the Ride plate, because labels were placed beside where the rings would have been before they were pushed apart. Labels now follow their pushed-apart rings and stand under the ring when beside it would cover another ring or a plate; in `r5-again` that overlap is gone (`pictures/r5-again/sheet.jpg`). The key screens at 1366 by 768 (`r4w`) reported no problems (`pictures/r4w/sheet.jpg`).

Still wrong: the careless play still adds "gentle" instead of "quiet", because the handed-over edit to `play.mjs` was refused and was not made, so it reports '"quiet" was NOT added'. In `r5-again` the weigh-in also took 9.2 seconds against its 7-second limit (5.4 seconds in the other runs). The return play `r4-return` stopped: on the second visit the invention already has the umbrella from the first visit's record, so the rain passes, there are no held sentences, and the play script waits for one that never comes. Whether the second visit should start from the umbrella or from the strap is a question for the designer, and the play script's return path depends on the answer. The `scene.js` edit refused earlier was not made. Items 6, 7 and 8 above still stand.

## Second handover pass (15 December 2026)

The return play stopped because the second visit starts with the umbrella that the first visit fitted. The brief says what a second visit starts from: "Each change of a part changes the invention for the rest of the game, through `record.setBuild()`", and going back never removes the "Tested" tag. So the level was right and kept as it is, and the play script's return path was changed to expect what the level then does: with the umbrella already fitted, the second play checks that the rain passes, that no held sentence still waits after Florence's one, that the "Tested" tag is given, and then takes the invention to the tower and checks the record and the discoveries as before. No check that still applies was removed; the first play and the careless play are unchanged. Run `r6-return` played both visits to the end with no problems (`pictures/r6-return/sheet.jpg`): "Skip the instructions" was offered and no discovery was given twice.

The handed-over edit that makes the careless play add "quiet" was made with the file-editing tool (the button `add:ride:quiet`). Run `r6-again` added "quiet" to the brief and played to the end with no problems (`pictures/r6-again/sheet.jpg`).

Noticed and left for the designer: on the second visit Florence says "It took 0 changes to get here", because she counts only this visit's changes. In the careless play, the record's `first` field holds the results after the change of way up (egg whole, ears down), not the rocket boosters' first ride, because it is written when all four tests have first been run.
