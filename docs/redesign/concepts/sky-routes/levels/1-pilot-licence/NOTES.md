# Pilot Licence: notes

This is step 1 of Sky Routes, built from `BRIEF.md` on the shared town (`../../district/`) and the level kit. Every word on the page is a placeholder from the brief, and the page says so in its top right corner.

## How to run it

Serve `docs/redesign/concepts/` on any local web server and open `sky-routes/levels/1-pilot-licence/index.html`. Adding `?speed=4` plays everything faster. Adding `?at=fly1`, `report1`, `fly2`, `thirty` or `end` opens a later step with a ready-made flight, for checking only.

The play script is run from this folder. It uses port 8822 and the pre-installed Playwright Chromium.

- `node play.mjs` flies the brief's sample path with the real mouse pointer, saves a picture of every step in `pictures/play/`, prints the four counts, and then flies a careless flight (low over Tower Square and straight at the Glass Towers) and checks that its report differs from the sample report.
- `node play.mjs --again` plays to the licence, flies again twice and shows the first flight again (pictures in `pictures/play-again/`).
- `node play.mjs --feel` takes the pictures of the look and feel (Part B) in `pictures/feel/`. It holds the level's own clock at a named moment so that each picture catches that moment.
- `node play.mjs --size 1024x768 --at "name::query::ms"` takes single pictures at another size and checks that nothing is cut or scrolls.

## The four counts

The last full run printed `moveOn 2, decisions 13, longestWait 10.2 s, firstAction 1.5 s`. The run with `--again` printed `moveOn 4, decisions 18, longestWait 10.2 s, firstAction 1.1 s`. All are within the brief's limits. These are the same as before Part B, apart from small changes in the decisions counted, because the decisions depend on what the flown path passes.

The thirty drones gave 36 close calls on every run.

## What was checked

- `play.mjs`, `play.mjs --again` and `play.mjs --feel` ran to the end with no page errors.
- The careless flight's report differs from the sample report. It has 4 close calls instead of 2, a line about flying low over Tower Square, and a bumpy landing.
- The fit was checked on the screens with the most words (the first report, the licence, the thirty and the first flight) at 1280x720, 1280x680 and 1024x768. Nothing scrolls, nothing is cut, and no text is under 14 px.
- I looked at every picture of the play-through on the contact sheet `pictures/play/sheet.jpg`, and at the feel pictures on `pictures/feel/sheet.jpg`, opening several at full size.

## What was not checked

- No sound was heard by a person. The sounds are called in the code, but nobody listened to them.
- No person flew the drone by hand. Every flight was flown by the play script moving the mouse pointer along a path.
- The town's background sound and the district's `traffic` option are not in the district yet (Part A has not arrived), so the level was not run with them.
- The real speed was checked only in the software renderer, which is slow, so smoothness on a classroom computer was not seen.

## Part B: look and feel

Each item below names the picture in `pictures/feel/` that shows it.

- [x] A camera move caught half-way shows a smooth path, and no step change is a cut. Pictures f03 (0.2 s into take-off) and f09 (half-way into the landing) show the camera between its two places. Pictures f11 shows the report arriving while the camera glides up.
- [x] A press on a thing in the town shows the swell and the ring of sparks. Picture f12 shows a press on one of the thirty drones. The sparks are visible but small from the high camera; see "still weak".
- [ ] A drag shows the tilt, the shadow and the glowing places. This does not apply, because this level has no dragging.
- [x] A close call is caught with the white ring and the camera's lean. Picture f06.
- [ ] A good result is caught with the wave of light. This does not apply, because the reports have no ticks or marks.
- [x] Result rows are caught with the first row whole and the next arriving. Picture f11.
- [x] A landing is caught with its dust ring and the pad's lights running. Picture f10.
- [x] The level's first picture fades in from sky blue, and no picture of the play-through is white or blank. Picture f02 shows the faded-in first picture. Picture f01 was meant to show the sky-blue state before it, but the fade had finished before the screenshot was taken, so the sky-blue state itself is not caught.
- [x] Each moment of wonder is caught in one picture. The speed lines and the town tilting in a turn are in f08. The cloud wisp above height 28 is in f07. People waving up at a high drone are in f04, and the red edge with people covering their ears when the drone is low is in f05. The trails knotted over the town after the thirty stop are in f13.
- [x] The play script prints the same four counts as before the upgrade, within the brief's limits (see above).
- [x] The notes say which sounds were heard by a person: none were.

## What is still weak

- The sparks of a press on one of the thirty drones are hard to see from the high camera, even at four times their size.
- In f04 the waving people are small in the picture; a child may not notice them unless the drone passes close.
- When the drone passes close to the Sky Tower, the follow camera sits very near the tower's glass, and for a moment the drone is partly seen through the glass (play picture 03).
- The first sky-blue frame before the fade is not caught in a picture.
- Florence's bubble is empty and hidden during the thirty drones, which leaves the band bare for a few seconds.
- The flying was judged only from still pictures, not from a person flying by hand.
