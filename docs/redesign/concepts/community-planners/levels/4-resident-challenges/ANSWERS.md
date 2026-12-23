# Level 4, Resident Challenges: the designer's answers

These answers come from a designer who did not build the level. They were judged from the builder's pictures in `pictures/play-careful-1280-final2`, `play-careless-1366-final`, `shots-films-1280` and single pictures of the other folders. No picture was rendered for this level and nothing was played with a mouse. The eight sentences that show as [N1] to [N8] are not counted as faults.

## The proud test

**Is it long enough?** Yes. The careful play made 29 decisions at three doors that look like three different times and places.

**Does it need more activities or scenes?** No.

**Am I proud of it?** Yes, once faults 1 and 2 are repaired. The neighbour at each door is large and has a face that can be read, the solid wall is plain and hides the bakery so that its harm can be seen, and the grown hedge is the most inviting thing in its picture.

**Am I impressed by the experience?** Yes for the wall, the gateway opened by hand and the hedge a season later. Not yet for the moment the child chooses between Florence's cards, because the pale ghosts can hardly be seen. Movement and sound could not be judged from pictures.

## Faults, each with its exact change

1. **The pale ghosts are too faint.** The ghost of the hedge at door 1 and of the rack at door 3 can hardly be found (`16-d1-ghost-hedge.jpg`, `50-d3-ghost-rack.jpg`); only the zigzag's can be read, because of its dashed lines. Change, for every ghost at every door: draw it in white at 60 per cent, moving slowly between 50 and 70 per cent over two seconds, and draw its footprint on the ground as a dashed white line 4 pixels thick, as in level 5. A built fix keeps its own colours, so the two still cannot be confused.

2. **A neighbour whom the child gave to Florence does not appear in the result.** After the hedge the paper shows only Halima, and after the zigzag only Tovi, although Amir's or Wilf's card is on the slip (`19-d1-hedge.jpg`, `36-d2-zigzag.jpg`). The child cannot see that asking again worked. Change: the result paper has a row for every neighbour whose card is on the slip, after the rows it has now. When the model gives that neighbour no change, the row shows their figure in its calm pose, the sentence W288 for that neighbour at that door, and a tick. The model is not changed. The paper may grow downwards to 370 down, as the brief allows.

3. **The yellow tabs on the faces of a card are about 14 pixels.** Change: each face on a card is 38 pixels high and its tab 24 pixels, the whole face is the thing that is clicked, and a tab hops once every eight seconds while its face has not been asked. Three faces of 38 pixels fit the card's width of 132 at door 3.

4. **The headings over the cards stand in white boxes.** "What Halima asked for" and "Two other ways" only tell. Change: white words with a thin dark edge, 14 pixels, with no box behind them, at the same places.

5. **The zigzag ramp runs to the right edge of the picture.** Leave it. It cannot move left without covering the chalk game, most of it is seen, and the film shows it whole.

6. **Greta is seen from behind on the map for a child who comes back.** Leave it. She is looking at the same thing as the child.

## The points you named

- **Presses that only move the child on (10, 12 and 15, where the brief allows nine).** Accepted as built. The brief's own steps already make ten, and each of these presses holds a sentence that should wait for the child. Against 29, 17 and 25 decisions the level does not feel like pressing "Next". The brief's figure becomes "at most 10 on the careful path".
- **The ramps in `yard/sets.js`.** Yes, the yard should be corrected, because the closing draws the kept fix with `stepsSet` (`levels/7-closing/pics.js`) and would show rails only. Level 4's builder makes the change, in `stepsSet` only, by putting level 4's own arrangement there:
  - For `left` and `right`, in place of `piece(g, 'ramp', { x, z: -6.6 })`: `piece(group(g, x, 0.4, 0), 'ramp', { z: -5.47 })` with x of -2.4 or 2.4, and the nine blocks of the solid foot exactly as in `doors.js` (`z = -2.85 - i * 0.45`, `y = Math.min(1.44, (-2.5 - z) * 0.365 - 0.1)`, each `b(g, x, 0, z - 0.1, 1.62, y, 0.46, '#c9bfa9')` where y is more than 0.02).
  - For `zigzag`, in place of `piece(g, 'zigzag', { x: 4.4, z: -8.6, season: S })`: `piece(group(g, 0, 0.2, 0), 'zigzag', { x: 6.7, z: -6.675, s: 0.85, season: S })` and the strip of grass `b(g, 6.7, 0, -3.95, 3.95, 0.21, 1.7, C.grass, { tex: 'grass' })`.
  - Nothing else in `yard/` changes. Level 4 keeps its own code. The builder then makes one picture of `yard/demo.js` with `?fix=left` and one with `?fix=zigzag` to show each whole ramp, and tells the closing's builder to make its picture of door 2 again.
- **The paper cards that mark the three doors on the map.** Accepted. They have a yellow edge, a face and a ring at the foot, and a ring alone would be hidden behind the homes.
- **The two cards that are not chosen stand lower while a ghost is shown.** Accepted. Their names stay readable, a click on either raises it, and the ghost matters more than the cards at that moment.
- **"You kept all three quick fixes" for a ramp on the other side of the steps.** Accepted. That ramp is still the straight ramp Tovi asked for, and the names in the sentence come from the people it touched, so the sentence is true.

## Answers to `QUESTIONS.md`

1. The ramps placed further forward: accepted, and the yard is corrected as written above.
2. The play gate made from the play corner and two gateposts: accepted.
3. The view of the three places for "Move the bins": accepted.
4. The slip from 240 across and 400 wide, the waiting cards below it, the discovery's paper at the top right: accepted.
5. "Today" and "By next season" on one paper: accepted. It reads well.
6. Three faces on the first card at door 3, with the outline on the first only: accepted, with fault 3.
7. The paper cards on the map: accepted.
8. The count of presses: accepted, see above.
9. The form of W153: accepted, see above.
10. The lowered cards: accepted, see above.

## Level 3, the turbine

This is also written in level 3's `ANSWERS.md` as "Round 3". Putting the turbine and the flag back stands.

## New words

W288 is added to `../../WORDS-NEEDED.md`, Part J.

## For every level (added to the list)

31. A pale ghost of something that could be built is at least half as strong as the built thing and has a dashed footprint on the ground, so that it is found at a glance.
32. When the child has given Florence a person to think about, the result shows that person, also when nothing changed for them.
33. When a level has to place a shared piece differently from `yard/` to make it visible, the yard is corrected in the same way, so that every later picture of it agrees.
