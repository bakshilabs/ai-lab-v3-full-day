# The opening (level 0): notes from its builder

## How to run it

Open `index.html` in this folder through any local server that serves `docs/redesign`. The play script serves it itself on port 8912 (or on a free port if 8912 is taken). Run it by full path with the Mac's own graphics:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/0-opening/play.mjs play-1
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/0-opening/play.mjs keys-1366 --size 1366x768 --at title,map,ride,told-1,paint,patch,ordinary,passed,asked,unusual,idea,end
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/0-opening/route-check.mjs
```

The first word is a new folder under `pictures/`; a run never writes into a folder that is already there. Without `--at`, one run plays the brief's sample path with a real mouse, waits 30 seconds without the mouse on the page and on each held sentence to prove that the words stay, then plays the second visit (Start, the sign pressed at once, "Skip the ride") and the base map's way back in (`?at=paint`). `--quick` leaves out the 30-second waits. Each run ends with `sheet.jpg`, a contact sheet of all its pictures in order.

## What has been checked

- Nine runs of the play script were allowed on the MacBook on 16 December 2026: single pictures of the paint step and of six lawn steps while the camera and the people were placed, and one quick run of the sample path (`pictures/quick-1/`). The tenth, a single picture to measure the click areas of the three unusual things, was refused by the Mac's safety check (see `../../HANDOVER.md`). The sample path has therefore not yet been played whole after the last repairs, and nothing has been pictured at 1366 by 768.
- The quick run went through the title, the world map, the ride, the page, the colour (teal, then coral), the patch, "That is my rocket", the calm test and both held sentences, and the first unusual test. In it, the title showed only the name and "Start", and the lawn had not been built behind the title or the map; exactly one sign could be pressed on the map; Florence's sentence stayed unchanged for the whole ride; only one thing had the turning outline in every picture, and none in step 9; the first flag took the coral colour; the model was about 80 pixels tall in the calm flight and left a pale trail.
- The quick run found one fault: a click on the fan set up the heavy load, because the three things' click areas overlap. The level now gives a click to the thing whose middle is nearest to the pointer, and the play script clicks each thing's middle. This repair has not been seen in a picture yet.
- After the quick run, the patches were moved higher (they covered Tomas's face), a used thing's plate turns grey as soon as Tomas has set it up, and Tick's bubble was raised so that Booster can be seen on top of Tick. None of these has been pictured yet.
- The route check (`route-check.mjs`): the convoy's route is 377 units long, driven at about 45 units a second on average. `checkPath()` finds no jump. The convoy only moves forwards, the camera stays behind it the whole way and turns at most 37 degrees a second, and every square driven over is a road square. `compareCamera()` at 30 degrees finds 232 of 754 half-unit steps where the camera's heading differs from the road's by more than 30 degrees (64 above 45 degrees, none above 70; the largest is 63 degrees at the second corner), so the check exits with a fault. See `../../QUESTIONS.md`, the opening, item 11.

## The counts

The play script prints the counts at the end of the sample path. The quick run stopped before the end, so the counts have not yet been read. The level counts: presses that only move on (`moveOn`), "Next" presses (`nexts`), decisions, the longest wait, the first action and the first paint tin (measured from when the tins appear), and the ride's length.

## The four answers

1. **Is the level long enough?** Yes, I think so, but I have not timed it. The brief asks for about four and a half minutes. The journey takes about half a minute, the page and the paint about a minute, the calm test with its two held sentences about a minute, and each unusual test with its held idea about forty seconds. With two unusual tests, as on the sample path, that comes to about four minutes; a child who tries all three is close to the brief's length.
2. **Does it need more activities or scenes?** No. The brief's steps are all there, and the three different flops are the heart of the level. What it needs is the checking described above, not more.
3. **Am I proud of it?** Not yet. I am pleased with the picture of the real Kestrel standing in the hall door above the small foam model, with Tick, Booster and the crew in front of it, and with the calm flight and its trail. But the level has not been played whole after its last repairs, the shaking start and the end have only been seen in single pictures, the convoy's camera fails one of the travel checks, and nothing has been seen at 1366 by 768. I cannot be proud of a level I have not seen played to its end.
4. **Am I impressed by the experience?** Partly. The arrival on the lawn, the colour rolling onto the real rocket and the model's flights read well in the pictures. The ride is short and pleasant but the camera swings at the corners, and the transporter's covered capsule is hard to read from behind.

## What is still wrong or not yet seen

- The whole sample path, the second visit and the way back in from the base map have not been played to the end after the repairs (the command was refused; it is in `../../HANDOVER.md`).
- No picture has been taken at 1366 by 768.
- The nearest-thing click for the three unusual things, the higher patches, the grey plate of a thing that has been set up, and Booster visible under Tick's bubble have not been pictured.
- The shaking start has not been seen in flight, and whether the three flops end where the brief's numbers say has only been seen for the calm test and the heavy load.
- `compareCamera()` at 30 degrees fails on the convoy's route, and the ride slows at the corners, which departs from rule T3 (see `../../QUESTIONS.md`, the opening, item 11).
- The hall does not fill the top half of the picture; it is a tall narrow building in the middle with sky on both sides (item 2 there).
- The painters on their lift are very small, about 11 pixels tall.
- The patch on the astronauts' sleeves and on the real capsule has not been checked in a picture.
- The idea sentences for the heavy load and the shaking start, and what Florence says when one or no unusual thing is left, wait for the writer (`../../game/NEW-WORDS.md`).
- The counts have not been read from a finished run.
