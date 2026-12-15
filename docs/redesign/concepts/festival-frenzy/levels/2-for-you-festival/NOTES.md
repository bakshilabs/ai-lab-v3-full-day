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
