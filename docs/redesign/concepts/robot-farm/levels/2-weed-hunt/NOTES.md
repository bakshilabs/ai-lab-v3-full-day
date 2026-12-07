# Weed Hunt: notes from the builder

**State on 7 December 2026, after the director's second round: built and proved by mouse at three sizes.** The sample path plays from start to finish with the real mouse, with no page error and no failed check, at 1280 by 720, 1024 by 768 and 1280 by 680. The level has not been joined into the Robot Farm game, and nothing has been committed or pushed.

## What is in this folder

- `index.html` and `level.js`: the whole level as the brief describes it, on the shared farm and the level kit. The child tags plants with Keep and Pull by clicking, then sends Digby down the third row and the fourth row. The result shows rings, flags, three stakes, Florence's count and two marks. The child can open the match card on any plant with a red ring, change the tags and run again at twice the speed (earlier tries stay listed), and then finish in a row view at the east end. The level writes the record field `weeds` and sends `{ robotFarm: 'end' | 'next', part }` to a page that holds it. It honours `?speed=`, `?at=tag|row3|row4|result|end` and `?next=`.
- `play.mjs`: the brief's sample path with the real mouse, at 1280 by 720 (or `--size 1024x768`, `--size 1280x680`). Pictures go to `pictures/play/` (or `play-<size>/`). It prints the record and the four counts, checks Florence's numbers against the stakes, and fails if any words are cut off or off the screen, or if a button lies over the corner label.
- `mouse.mjs`: the six mouse checks of BUILDER-RULES.md section 6, with pictures in `pictures/mouse/`. Its check 6 runs `play.mjs` at the two other sizes; `--no-sizes` leaves that out.
- `shot.mjs` takes single test pictures. `sheet.mjs <folder>` makes a contact sheet. `dbg.mjs` measured a fault in the layout of the tries buttons.
- `QUESTIONS.md`: the choices made where the brief was silent.

## Contact sheets

- `pictures/play/sheet.jpg`: the sample path at 1280 by 720, in 25 pictures.
- `pictures/play-1024x768/sheet.jpg` and `pictures/play-1280x680/sheet.jpg`: the same path at the two other sizes.
- `pictures/mouse/sheet.jpg`: careless play, the dead middle of every target, and a hovered alive thing, in 14 pictures.

## What changed in this round

- The tagging step is now seen in daylight from the south, tilted 50 degrees down, instead of from straight above. The plants stand up, and the oak's shade and the mud show as darker patches of the field. The camera sets its distance so that the whole patch fits at every screen size.
- The plates are a calm flat yellow with no glow. At 1280 by 720 a plate in the nearest row is about 96 pixels across and one in the second row about 88.
- Kit and Mina stand at the near edge of the rows and look up at the child. Their speech bubbles sit beside their faces, level with them, with the tail pointing at the face.
- Digby's eye sits in Florence's band during tagging, so it covers nothing in the field.
- In the result, pulled plants lie a little to the east of their place, so none touches the corner label. The tries now sit in the band, and only the three most recent tries and the one on show are listed, so they never cover plants.
- In the end scene, the pumpkin's sign moved to the west of the pumpkin, clear of Mina's head.
- The clickable area for each red-ringed plant was made flat, because in the tilted view a tall area for one plant overlapped the plant behind it and opened the wrong match card.

## The four counts (sample path, all three sizes)

- **Presses that only move on: 1** when the level plays by itself ("Finish"). Inside the game it is 2, because the "Next" button counts too. The brief allows 2.
- **Decisions: 12.** These are the six tags of the first try and the six added for the second. The brief asks for at least 8.
- **Longest wait: 8.8 seconds.** This is the first row. The brief allows 9.
- **First action: about 0.4 seconds** after the page is ready. The brief allows 4.

The script's careful play takes about 86 seconds. A child who reads Florence, hovers over plants to hear Kit, and opens a few match cards will probably take four to six minutes.

## What the mouse checks showed

- **Careful play** passed at all three sizes, with no page error, true numbers on both tries, and no words cut off.
- **Careless play** passed, with true numbers at the end and the tags kept.
- **Click then click:** the level has no drag; every move is a click on a plant and then a click on Keep or Pull.
- **Dead middle:** all 19 plates opened their own buttons and made no tag, and all four red-ringed plants opened their own match card. Every button answered.
- **Alive things:** 10 of 10 answered the pointer.

## The proud test

1. **Is it long enough?** Yes. There are two tries with real choices, a test seen from among the people, a result to read, and match cards to open.
2. **Does it need more activities or scenes?** No. Six beats are enough for its place in the hour.
3. **Am I proud of it?** Not fully. The tagging step is much better than the straight-down view: the field has depth and the plants read as plants. But Kit and Mina are still small and seen from above, and in the result they lean at the left edge so that they look as if they are lying down.
4. **Am I impressed by the experience?** Yes for the run, the pumpkin moment and the result. The tagging step is clearer and warmer than before, but the human story there is still weaker than in the row views.

## What is still weak

- **The children cannot be 180 pixels tall at this tilt.** With the whole field width in view, a child standing at the near edge measures about 78 pixels at 45 degrees, 57 at 55 degrees and 45 at 60 degrees. In the built view at 50 degrees, Kit is about 128 pixels tall and Mina about 100, because they stand nearer the camera than the rows. Reaching 180 pixels needs either a lower camera (about 25 degrees gives about 165 pixels, but the far rows then crowd together) or a view of only part of the field. That is the director's decision.
- Seen from above at this tilt, the children's faces show, but their bodies are short and foreshortened.
- In the result, the children stand at the left edge, where the wide view makes them lean, so they look as if they are lying down.
- In the result, the yellow plate under a pulled plant hides most of the plant inside its red ring.
- The soil is still dark, so the field is less sunny than the row views.
- Sound was not heard and smooth movement was not judged; only still pictures were checked.
