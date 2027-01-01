# For You Festival: the builder's notes

## What is here

- `index.html` opens the level. `level.js` is the level, `level.css` its look, `scene.js` the place (the crew tent, Marlo's table, the model, the people, the patterned ribbons and the walking paths), and `words.js` the words, with the sentences that the brief gives only as examples made from the results.
- `play.mjs` plays the level whole with the mouse, as the brief's sample path says, and makes a contact sheet. `look.mjs` takes single pictures of single page loads, for example the walk view at one attraction (`look=pizzaWheel`).
- `words-check.mjs` runs with node alone and checks the sentences and the eight results against the brief. It passes: every example in the brief comes out word for word, and Tip's routes, the 19-cell and 21-cell routes and both of Wren's learning results are as the brief says.
- The record field is `routes`, as the brief says.
- The ground's discovery ledger had empty sentences for `routes.why`, `routes.compare` and `routes.learn`. They are now filled from WORDS-WRITTEN.md (W58 to W60 and W73 to W75), as the builder of level 1 did for its own three. This is the only change made outside the level's folder, apart from the game's notes.

## How the level goes

1. The table view opens with the instruction page, and the child's own ribbon from the line-up lies on the model with a teal ring round it. "Next" lifts it away.
2. Florence asks the child to click each visitor. Each stands behind a yellow plate; the leftmost one who has not spoken has the turning outline. A click opens that visitor's words in a bubble beside the head. When all three have spoken, "Next" appears.
3. Marlo taps his four blocks, says his line in a bubble, and Florence asks the child to test it. "Send all three round the Top Four" drops to the walk view, which shows each visitor's best and worst moment (about 9 seconds in all).
4. Back at the table, the three cards turn over to show four faces each, with a bench for Ines's missed stop, and Florence's held sentence gives the result.
5. "Ask Tip for a route for each of them": Tip turns to each visitor, its jars fill, the ribbon runs out across the model and the card's slots fill one by one.
6. A click on a stop opens the why card with Florence's sentence; a click on one wristband shows that visitor's jars on Tip, and a click on a second puts both sets of jars side by side.
7. "Walk with Ines" (then Tariq, then Wren, each with the turning outline in turn) walks the route on the real ground in 8 seconds, with the footprints emptying in the bottom left corner and on the card. A visitor at their limit rubs a foot and sits on the nearest bench.
8. Back at the table, the card turns over to the faces, the three lines appear one by one, the visitor says one sentence, and only then do the marks appear.
9. After the first result, the dragging page shows, with "Show me". Blocks can be dragged onto slots, or clicked and then a slot clicked. A missed drop gets Florence's sentence.
10. After any walk, "Let Tip learn from this walk" sends marbles from the faces into Tip's jars, Florence says what changed, and "Show Tip's new route" lays a pale ribbon beside the child's, with "Use Tip's new route" and "Keep my route".
11. "Back to Tip’s route", "Walks so far" and the lines of a walk sit in a block at the right of the table for the visitor the child last acted on. "Finish" appears once all three have walked.
12. The end shows the three crossing at the Long Walk and Ribbon Row, waving, with Bo running towards the Pixel Tent, and Florence's two closing sentences.

## What was checked, and what was not

- Every module passes the module check, and `words-check.mjs` passes.
- **No picture of the finished level has been taken.** The Mac's safety check refused the builder's third test picture, so the rest was written with code only. The commands that wait are in the game's `HANDOVER.md` under "For You Festival", section 5, with what to look for. The two early test pictures (`pictures/t1/`, `pictures/t2/`) show an earlier camera.
- So these are not yet known: whether the level runs without an error in the browser; whether the cards, bubbles and the block at the right cover a face, a block or Tip; whether the walk camera stays out of tents; whether the drag lands on the slots; and the four counts.

## The four counts expected

On the sample path the level should count 2 presses that only move on ("Finish" and "Play again"), more than 8 decisions (every visitor clicked, the Top Four, Tip's routes, the why card, two wristbands, five walks, about ten changes of stop, letting Tip learn, the new route, keeping the child's own and going back to Tip's route), and the first action at the moment the page is left. The longest wait should be the Top Four walk, about 9 seconds and a little more for its two fades of a quarter of a second. None of this has been measured.

## What is still weak

- The sizes of the table view do not meet the brief (QUESTIONS.md, item 27): plates are about 36 to 39 pixels apart where the brief asks 64, and faces about 60 to 75 pixels where it asks 80. That is by reckoning, not from a picture.
- The block of results at the right and the learning buttons in the band move away from the brief's places (QUESTIONS.md, items 30 and 31).
- An 8-second walk over up to 70 units of path will look like running.
- A filled slot shows only the kind's colour and sign, not the attraction itself.
- There is no footstep, "ooh" or sigh sound.

## The proud test, round 1

1. **Is it long enough?** By the steps, yes: the sample path has about 13 screens, five walks and a dozen changes, which should fill the brief's 8 minutes. I have not played it, so I cannot say so from experience.
2. **Does it need more activities or scenes?** Not more; it needs the ones it has to be seen and repaired. The brief's activities are all built.
3. **Am I proud of it?** No, not yet. I am proud of the logic, which `words-check.mjs` shows to be right, but I have not seen a single picture of the finished level, and a level I have not seen I cannot be proud of.
4. **Am I impressed by the experience?** I cannot answer that honestly without pictures. The weakest parts on paper are the crowded table view and the very fast walk.

## The handover pass (15 December 2026)

The handed-over commands of section 5 of `HANDOVER.md` were run on the MacBook after the owner approved them. The test picture of section 4 was not run, because the whole play now pictures the finished level.

- In `play.mjs` the waits now give the browser `null` as their argument (in level 1 a wait without it timed out although the button was there). The first whole play, `pictures/play-1`, then passed with no errors.
- Repairs after `play-1`: the walk view lost the visitor during a walk (`play-1/23-walk-wren.jpg` shows only the path), and in one picture of `play-2` the camera stood almost inside Wren's arm. The walk camera now always looks at the visitor, follows twice as closely, and never comes nearer than four fifths of its set distance (`camTick` in `level.js`). Florence's band was empty while "Ask Tip for a route for each of them" waited; it now keeps the Top Four result sentence, and the missing sentence is listed in `../../game/NEW-WORDS.md`. The play script now takes two pictures in each walk, at about 2 and 3 seconds.
- The last whole play, `pictures/play-3/sheet.jpg` (43 pictures), passed with no errors. Its counts: 1 press that only moves on ("Play again" is not pressed), 30 decisions, 7 presses on pages and held sentences, the longest wait 12.3 seconds and the first action 1.6 seconds after the page. The instruction page had the same words after 30 seconds, "Show me" changed no route, a missed drop got Florence's sentence, and "Skip the instructions" worked on the second opening. All eight results of the brief came out as written (the Top Four 3, 8 and 7 smiles with Ines sitting down; Tip's routes 9 with Ines sitting down after 23 cells, 12 and 4; Ines's 19-cell route 12 smiles; Wren's 21-cell route 11 smiles from 3 kinds; Wren's jars after learning games 6, food 2, making 4 and music 2). The three discoveries were made (`routes.why`, `routes.compare`, `routes.learn`).
- The walk view at all twenty attractions, with Ines, Tariq and Wren, is `pictures/look-1/sheet.jpg`: no camera ends inside a tent, and the visitor stands in front of the place each time. The key steps at 1366 by 768 are `pictures/at-1366/sheet.jpg`, with no errors.

What is still wrong, for the design agent:

- The longest wait is 12.3 seconds, just over the rules' 12 and well over the brief's 9.
- In a moving walk the visitor is still often seen from behind or partly behind a post or sign, and in a fast repeat the camera can stand so close that Ines's head is cut by the top edge (`play-3/14-walk-ines-a.jpg`, `29-walk-ines-again-a.jpg`, `15-walk-ines-b.jpg`). The brief asks for the face in view.
- The block of a walk's lines at the right of the table touches Wren's wristband and lies over Marlo (`play-1/30-result-wren-21.jpg`), and Marlo's head is cut by the right edge.
- Marlo's bubble at the top right covers the top of his head at 1366 by 768 (`at-1366/03-topfour-1366x768.jpg`), and in the closing picture at 1366 by 768 Tariq walks very close to the camera (`at-1366/13-end-1366x768.jpg`).
- After the dragging page, Florence's band keeps the dragging page's sentence for the rest of the level, including after "Show Tip's new route".
- The sizes of the table view still do not meet the brief (QUESTIONS.md item 27). `mouse.mjs` has not been written.

## The engagement round (1 January 2027)

The picture of a place is carried like a card, and the ribbon is drawn from stop to stop (FF-5). The whole account is in `../../game/ENGAGE-NOTES.md`. The play script takes `--port=N`, waits up to five minutes for a slow page, and takes `--fx off` for a machine without a graphics card.
