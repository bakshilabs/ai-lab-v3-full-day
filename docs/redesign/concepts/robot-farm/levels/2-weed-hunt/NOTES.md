# Weed Hunt: notes from the builder

**State on 7 December 2026: built and proved by mouse at three sizes.** The sample path plays from start to finish with the real mouse, with no page error and no failed check. The level has not been joined into the Robot Farm game, and nothing has been committed or pushed.

## What is in this folder

- `index.html` and `level.js`: the whole level as the brief describes it, on the shared farm and the level kit. The child tags plants with Keep and Pull by clicking, then sends Digby down the third row and the fourth row. The result shows rings, flags, three stakes, Florence's count and two marks. The child can open the match card on any plant with a red ring, change the tags and run again at twice the speed (earlier tries stay listed), and then finish in a row view at the east end. The level writes the record field `weeds` and sends `{ robotFarm: 'end' | 'next', part }` to a page that holds it. It honours `?speed=`, `?at=tag|row3|row4|result|end` and `?next=`.
- `play.mjs`: the brief's sample path with the real mouse, at 1280 by 720 (or `--size 1024x768`, `--size 1280x680`). Pictures go to `pictures/play/` (or `play-<size>/`). It prints the record and the four counts, checks Florence's numbers against the stakes, and fails if any words are cut off or off the screen, or if a button lies over the corner label.
- `mouse.mjs`: the six mouse checks of BUILDER-RULES.md section 6, with pictures in `pictures/mouse/`. Its check 6 runs `play.mjs` at the two other sizes; `--no-sizes` leaves that out.
- `shot.mjs` takes single test pictures. `sheet.mjs <folder>` makes a contact sheet. `dbg.mjs` measured a fault in the layout of the tries buttons.
- `QUESTIONS.md`: seventeen choices made where the brief was silent.

## Contact sheets

- `pictures/play/sheet.jpg`: the sample path at 1280 by 720, in 25 pictures.
- `pictures/play-1024x768/sheet.jpg` and `pictures/play-1280x680/sheet.jpg`: the same path at the two other sizes.
- `pictures/mouse/sheet.jpg`: careless play, the dead middle of every target, and a hovered alive thing, in 14 pictures.

## The four counts (sample path, all three sizes)

- **Presses that only move on: 1** when the level plays by itself ("Finish"). Inside the game it is 2, because the "Next" button counts too. The brief allows 2.
- **Decisions: 12.** These are the six tags of the first try and the six added for the second. The brief asks for at least 8.
- **Longest wait: 8.8 seconds.** This is the first row: the camera's drop, nine plants and the pumpkin scene. The brief allows 9.
- **First action: about 0.5 seconds** after the page is ready. The brief allows 4.

The script's careful play takes about 86 seconds. A child who reads Florence, hovers over plants to hear Kit, and looks at a few match cards will probably take four to six minutes.

## What the mouse checks showed

- **Careful play** passed at 1280 by 720, 1024 by 768 and 1280 by 680, with no page error, true numbers on both tries, and no words cut off.
- **Careless play** passed. It made ten clicks on the empty picture, clicks on every label, double clicks on plants and buttons, sent Digby the moment the button appeared with three tags, and clicked all through both runs and the put-back scene. The level reached its end with true numbers, and the tags were kept.
- **Click then click:** the level has no drag. Every move is already a click on a plant and then a click on Keep or Pull.
- **Dead middle:** all 19 plates opened their own buttons and made no tag. Keep, Pull, "Change the tag", "Take the tag away", both send buttons, all four red-ringed plants, "Change the tags", "Try 1" and "Finish" each answered. "Play again" was there at the end.
- **Alive things:** 10 of 10 answered the pointer: Kit, Mina, the pumpkin's sign and seven plants of the test rows. Digby was left out of the count, because its screen and lamp move all the time and the check cannot separate its answer from that.

## Mended in this round

- The tilt of the patch's own ground was the wrong way round, so the nearest row's plates were buried. Both tagging rows now show their plates.
- A page error happened when the level was opened at `?at=row4`.
- Digby's runs were shortened, and the longest wait fell from about 11 seconds to 8.8.
- The row view's camera was set back. Kit's head is no longer cut off. Digby is about 300 pixels wide, Kit about 390 pixels tall and Mina about 290.
- The end scene was rebuilt. Bis covered Digby and Kit had his back turned; now all four face the camera, with the pumpkin and its sign.
- The tries buttons were squashed to 57 pixels and their words were hidden. They now sit at the top right, at full size.
- Florence's band cut off her fourth line at 1024 by 768. It now keeps room for four lines, or five at narrow widths.
- The send button lay over the corner label at 1024 by 768. It now always sits below it.
- The scanner view is lighter, the robot's eye no longer shows an empty box, and plants of the test rows now sway when hovered.

## The proud test

1. **Is it long enough?** Yes. There are two tries with real choices, a test the child watches from among the people, a result to read, and match cards to open.
2. **Does it need more activities or scenes?** No. Tagging, two rows of testing, the result, inspecting, trying again and the end are already six beats. More would make it longer than its place in the hour.
3. **Am I proud of it?** Mostly, but not fully. The row views and the end scene are warm and full of people. The scanner view, where the child spends most of the time, is clear and works well, but it is still the plainest picture in the level. From straight above, Kit and Mina are only the tops of two small heads at the bottom edge (about 40 to 50 pixels), so the human story is weak in that view. Changing that changes the director's accepted high view, so I have not done it.
4. **Am I impressed by the experience?** Yes for the run and the result: the pumpkin moment and Digby's eye showing brown mud land well. In the tagging step the experience is good but quieter.

I did one round of rework (the list above). The two "mostly" answers come from the scanner view, which is a decision for the director, so I stopped there instead of reworking further.

## What is still weak

- In the scanner view, Kit and Mina are tiny from above, and the speech bubble sits by a head the child can hardly see.
- In the result, plants Digby pulled from the fourth row lie toward the top edge. Near the left end they touch the corner label.
- With three or more tries, the tries buttons grow leftward over the fourth row's right-hand plants. Two tries fit cleanly.
- In the end scene, Mina's head partly hides the "Mina's pumpkin" sign.
- Digby now works a row in about five to six seconds, faster than the brief's nine, to keep the longest wait under nine seconds.
- Sound was not heard and smooth movement was not judged; only still pictures were checked.
