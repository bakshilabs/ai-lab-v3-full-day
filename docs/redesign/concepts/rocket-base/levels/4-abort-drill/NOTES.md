# Abort Drill (level 4): builder's notes

## How to run it

Open `index.html` through a local web server from the `concepts` folder. The address `index.html?at=told-1` (and `told-2`, `board`, `wiring`, `drill`, `escape`, `beach`, `result`, `end` and the other states listed in `level.js`) opens the level at one moment for checking. `?record=none` plays without writing the record.

The play script is `play.mjs`. It writes every run to a new folder under `pictures/` with a contact sheet (`sheet.jpg`) and a log (`log.txt`). It is run by full path:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/4-abort-drill/play.mjs
```

Without options it plays the whole level as a child would, with 30-second waits on the two instruction pages and the result. `--again` plays a second visit (instructions skipped, "Show me", a missed plug, Pause, the all-in-Escape board, a pilot without engines, a full drill with one unsafe socket). `--ats` takes one picture of each `?at=` state. `--size 1366x768` changes the screen size and `--short` leaves out the long waits.

## The runs that were looked at

- Whole play at 1280x720: `pictures/play-sample-1280x720-20261215-221626/sheet.jpg`, 39 pictures, no faults. The first full drill gave 6 safe and 3 flights on; the second gave 6 safe and 5 flights on. Florence's sentences, the strip and the six small pictures agreed every time. All three discoveries were found.
- Second visit at 1366x768: `pictures/play-again-1366x768-20261215-222119/sheet.jpg`, 29 pictures, no faults. Pause stopped everything; "Show me" moved no plug; a missed plug gave the missed-plug sentence.
- Second visit at 1280x720 after the last repair: `pictures/play-again-1280x720-20261215-222328/sheet.jpg`, 29 pictures, no faults.
- Every state at 1366x768: `pictures/play-ats-1366x768-20261215-221449/sheet.jpg`, 13 pictures, no faults.

Counts from the whole play: 11 decisions by the child, 4 presses of "Next", the longest wait for something to happen 38 seconds (the 30-second wait on purpose plus a drill), the first real action after 34 seconds (because of the 30-second waits on the instruction pages).

## Improvement rounds

1. The board was moved so that Flop's face shows; the escape's beach shot was refilmed from the oystercatchers so that the capsule, the parachutes, the sea and the boat are seen; the mark beside each result was made to sit in the line of words.
2. Click-a-plug-then-click-a-post was repaired (the plug in the hand caught the second click); the wires were given their own lanes with rounded corners so that they no longer run in one bundle.
3. The words "Pretend lift-off" were moved to the lower right under Tick, because they ran off the right edge and then covered the board's "Hand control to the pilot".

## The four questions

1. **Is it long enough?** Yes, just. A child who reads the instructions, looks at the three lamps, runs a few single drills, sees one escape in full and runs two full drills takes roughly eight to ten minutes, which matches the brief's "about 8 and a half minutes". This is an estimate from the scripted play, not a timed play by a child.
2. **Does it need more activities or scenes?** No new activity is needed; the brief's single board is the activity. The one scene that would help is Tomas lifting the dummies out of the capsule at the end, which the level does not show (the dummies only flop).
3. **Am I proud of it?** Mostly yes. The board, the wires, the drills and the escape to the beach read well and every outcome agrees with the model. I am not proud of the framing at the right edge, where Zara and Tick are cut, and of Tomas being seen only from behind.
4. **Am I impressed by the experience?** Yes for the escape (the leap, the parachutes and the splash with the boat waiting) and for the full drill, which plays the six outcomes one after another. The single drills on the pad are quieter and rely on the clock and the small faces.

## What is still wrong

- Zara and Tick are partly cut by the right edge of the picture at both screen sizes.
- Tomas is seen from behind; his face never shows.
- At the end, the dummies flop in their seats but Tomas does not lift them out.
- The lamp card covers Imani's coat while it is open.
- Near the posts the wires still cross one another where several plugs share a post.
- The "it helps to know what each trouble means" sentence stays in Florence's band for a long time, because nothing replaces it until a drill ends.
- The words still missing are listed in `../../game/NEW-WORDS.md`, and the choices made where the brief was silent are in `../../QUESTIONS.md`.
- Smooth movement and sound were not judged; the pictures cannot show them.
