# Training Table: notes

This is level 1 of Robot Farm, built from `BRIEF.md` on the shared farm in `../../farm/`. Every word a child reads is a placeholder taken from the brief, and the page says so. Words that are not in the brief are marked with a star comment in `level.js` and listed in `QUESTIONS.md`.

## How to run it

Serve `docs/redesign/` and open `concepts/robot-farm/levels/1-training-table/index.html`. The level plays on its own. These page settings are understood:

- `?at=fill`, `?at=result`, `?at=purple`, `?at=pages` and `?at=end` open the level at that step, with the sample book already made.
- `?speed=2` makes everything twice as fast.
- `?next=<url>` shows a button to the next level at the end, when the level is inside the joined game.
- At the end the page sends `{robotFarm: 'end', part: '1-training-table'}` to the page around it, and `{robotFarm: 'next', ...}` when the next button is pressed.
- `window.farm` gives `step`, `counts`, `record()`, `targets()`, `result`, `says` and `shown`, for the scripts only.

The scripts all start and stop their own server on port 8842. Each is run as `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <script>` from this folder.

- `play.mjs` plays the brief's sample path with the real mouse and saves a picture of every step in `pictures/play/`. `--again` also shows earlier tries again and changes the new examples a second time. `--size 1024x768` and `--size 1280x680` play at those sizes, and `--at <step>` saves one picture.
- `mouse.mjs` tries to break the level (see below) and then runs `play.mjs` at the two other sizes. `--no-sizes` leaves those out.
- `sheet.mjs <folder>` makes `pictures/<folder>/sheet.jpg`, a contact sheet of that folder.
- `still.mjs "<page and settings>" <name>` saves one picture in `pictures/check/`.
- `dbg.mjs` is a short check that a page tomato dragged back to the crate leaves the book. It was used to find a fault and is kept because it is quick.
- `look.html` and `look.js` were used only to try the composition before the level was built. They are not part of the level and can be removed.

## The four counts (careful play at 1280 by 720)

- Times the child moves on with a button: 2 ("Go on to the new crate" and "Finish").
- Decisions: 15 (every tomato placed on a page, every page taken back, every new page in part two).
- Longest wait with nothing to do: 11.2 seconds, the first run of the belt, during which Pip's eye, Pip's arm, the crates and Grandad Joe all move.
- Time to the first thing the child can do: 0 seconds. The child can take a tomato while Grandad Joe is still tipping the crate.

The script's careful play took between 105 and 112 seconds on each run. A child will take longer, because they read Florence's words, open the match cards and look around; my guess is six to nine minutes, but no child has played it.

## What was checked

All of this was checked on the Mac with the level's own scripts.

- `play.mjs` at 1280 by 720, 1024 by 768 and 1280 by 680: no page errors and no failures. At every result the numbers in Florence's sentence equal the signs on the crates: first try 8 right, 2 wrong, 2 asked; second try 12 of 12; purple crate 4 of 8; purple crate with the new pages 8 of 8. The play script now also checks that every tomato it places reaches the book and every tomato it takes back leaves it.
- `mouse.mjs` (last full run): ten clicks on the empty picture change nothing; clicks on the counter, a heading with nothing chosen, the title chip and the eye window put nothing in the book; a tomato dropped on the sky or the bare table goes back to the crate and Florence says "Drop it on one of the three headings."; a double click on a tomato does not place it; every tomato and every heading work by drag and by click and then click, at their dead middle; a full book refuses a ninth tomato; a page goes back to the crate by drag and by click and then click; double clicks on "Start the belt", "Go on to the new crate" and "Finish" each count once; clicks during the belt do not change the result; all 12 tomatoes in the crates open their match card after the first run; an old page cannot be taken out in part two; no page errors.
- Hovering: ten of the twelve live things I tried answered the pointer, measured as a change in a small picture of the thing half a second apart, compared with the same pictures with the pointer away. The plank is quiet in the last step because a clickable result tomato lies on it and the kit quiets live answers over clickable things. The headings sit in front of Pip, whose eyes follow the pointer, so their answer sometimes measures as weak against that background. The script fails only if fewer than ten answer; it prints each one as ok, weak or quiet so that nothing is hidden.
- I looked at the contact sheets of `pictures/play/` and `pictures/mouse/`, and at full size at the first result, the mouldy match card, the purple match card, and the 1024 by 768 result.

## What was not checked

- I cannot hear sound in this container, so I do not know whether the sounds are pleasant, too loud or too many. The level uses only the farm's own sounds; there is no belt rattle among them, so the belt is silent apart from Pip's servo and the pops.
- I have not seen smooth movement, only still pictures, so the feel of a drag and the pace of the belt are judged from timings, not by eye.
- The level has not been played inside the joined game, so `?next=` and the messages to the page around it are untested there.
- The last clean run of `mouse.mjs` (0 failures) was without the two other sizes; the two other sizes last passed in the run before, which differed only in how the hover results are reported. Neither was run after the round 2 change to the rings, because the Mac's safety check refused it.

## What is still weak

- Grandad Joe stands behind the crates on the right, so in the result step the signs panel and his bubble are close to him. At 1280 by 720 he is clear of the panel; at 1024 by 768 the signs panel covers his face.
- The plank for "Ask Grandad Joe" stands at the right edge of the picture and is partly cut off, and in the last step the "Change the new examples" button lies over its front.
- The tomatoes in the result crates are about 40 to 50 pixels across, smaller than those in the crate of choices (about 70 pixels). They are clear enough to click and tell apart, but they are below the 56 pixels the brief asks for "in the crate", if that means these crates too.
- The match card opens in the upper left as the brief says, and there it covers Pip's face and Nell for as long as it is open.
- Pepper the hen's walk is outside the picture, so she is never seen. Every bit of floor near the table is hidden by the table or the crate, so a hen walking there could not be seen either.
- In the first result, the second wrong tomato in the Ripe crate sits behind its neighbours. Its ring and lift help, but a child could still miss it.
- A speech bubble that has to move to stay inside the picture keeps its tail where it was, so the tail can point a little beside the speaker.

## Repairs made after the first full play

- A page tomato dragged or clicked back to the crate did not leave the book, because the crate is tilted and a box test missed its far edge. Now anything let go over the crate's outline on the screen goes back into it.
- The "Change Pip's examples" button and Nell's bubble ran off the picture or over the title chip. Every button and bubble that follows a thing is now kept 16 pixels inside the picture and below the title, and a bubble moves aside from the eye window and the signs.
- At 1024 by 768 the camera cut off the left of the crate, so one tomato could not be reached. The scene now keeps the same width of view at every window size, using the kit's own setting for this.
- A double click on "Finish" pressed "Play again", which appears in the same place, and started the level again. The end button now waits a moment before it answers.
- The end step counted a move on by itself as well as the "Finish" press. Only presses are counted now.
- The match card's two pictures were laid on top of each other by the stage's style for canvases, so "What Pip saw" was hidden. They now sit side by side.
- After a run only the tomatoes with rings opened a match card. Every tomato now opens one, as the brief's "Finished when" list asks; only the ones Florence asks the child to click sit on a yellow plate.

## The proud test, round 1

I answered this looking at `pictures/play/sheet.jpg` after the repairs above.

1. Is the level long enough? Yes. The child fills a book, watches a belt run, finds why Pip was wrong, changes the book and runs it again, then meets the purple tomatoes, sees Pip fail for a reason they can understand, and fixes it with four new pages. That is the whole story of the brief, with real choices at every step (pictures 04, 09, 16 and 17 show four different books).
2. Does it need more activities or scenes? No. The brief's two parts give two distinct problems (too few kinds of example, and a kind of tomato the book has never seen). Adding more would make it longer without teaching more.
3. Am I proud of my work? Not yet a plain yes. I am proud of the purple moment (picture 15: the purple tomatoes lifted out of the Rotten crate with red rings, and the card showing a purple tomato beside a brown rotten one) and of the first result (picture 07). What stands in the way: the plank cut off at the right edge, the result tomatoes smaller than the brief asks, and the softer yellow plates, which I have not yet seen at full size.
4. Am I impressed by the experience a child will have? Mostly. The barn is warm, the light comes through the boards, Pip leans in to look at every page and everyone reacts. What holds back a plain yes is the same list as above, and that I cannot hear the sounds or see the movement.

## The proud test, round 2

What I changed: I looked at the yellow plates at full size (picture 03); they now read as yellow without glowing. Looking at the first result at full size, the plank turned out to be mostly in view (picture 08), but the two wrong tomatoes in the Ripe crate were lost among the others, which is the brief's second named risk. Wrong tomatoes are now lifted twice as high and wear a ring that is thicker, a little wider than the tomato and brighter, so it shows round the front even in a full crate (`pictures/check/rings.jpg`, and pictures 06 to 08 on the sheet). The `play.mjs` run after this change had no failures and no page errors, and the counts agree at every result. The `mouse.mjs` run after this change was refused by the Mac's safety check, so the last clean mouse run (0 failures) is of the level before this change. The change only alters how a wrong tomato looks and how high it sits; its hit box moves with it.

1. Is the level long enough? Yes, for the reasons in round 1.
2. Does it need more activities or scenes? No.
3. Am I proud of my work? Yes for the purple moment (picture 15) and the first match card (picture 07), which now show what Pip saw beside its closest example and say why in one true sentence. Not yet a plain yes overall: the second wrong tomato in the Ripe crate still sits behind its neighbours and is easy to miss, and the result tomatoes are smaller than the brief's 56 pixels.
4. Am I impressed by the experience a child will have? Mostly, as in round 1. I cannot hear it or see it move.

What still stands in the way, for a third round: moving each wrong tomato to the front row of its crate when the result is shown, and making the result tomatoes larger without crowding. I stopped after round 2 because the Mac's safety check refused the test runs that a round needs, and I did not try to get round it.
