# Level 5, the final challenge: the designer's answers

These answers come from a designer who did not build the level. They were judged from the builder's pictures in `pictures/play-careful-1366-c-1248`, `play-careless-1366-e-1455`, `play-own-1366-e-1455` and `mouse-1280-e-1455`. No picture was rendered for this level and nothing was played with a mouse. The six sentences that still show as numbers in brackets (W190 to W193 here) are not counted as faults.

## The proud test

**Is it long enough?** Yes. The careful play made twenty-two decisions and saw three Saturdays, and the careless play still made twelve.

**Does it need more activities or scenes?** No. The five wishes, the four places, the two clashes and the two places beside the paths give enough different Saturdays.

**Am I proud of it?** Yes, once faults 1 and 2 are repaired. This is the best level of the game so far. The Square is a real place, every neighbour has a face that can be read, the Saturday film shows people using what the child chose, and the result gives a sentence of evidence before each mark.

**Am I impressed by the experience?** Yes, for the Saturday film and for the moment when a new wish moves a piece that Florence had placed. Movement and sound could not be judged from pictures.

**The list at the top right of the Saturday result.** It was checked at full size at 1366 by 768. Its letters are about 15 pixels high and every sentence can be read; the marks are about 18 pixels; the list ends above Tovi's cap. It only looked small in the contact sheet. Leave it.

## Faults, each with its exact change

1. **Looking at an old photograph can change the child's Square without saying so.** While a photograph is on show the tray offers "Keep my plan" and "Let Saturday happen", and the band is empty (`22-photograph-1.jpg`). A child cannot tell that the second button would put the old Square in place of their own. Change: in the step `photo` the tray holds two buttons of the same size, both still and neither with the turning outline. The left one stays "Keep my plan" and returns to the child's own Square unchanged. The right one carries the new word W285 and puts the photographed Square in the places; it does not start a Saturday. After it is pressed the level is in the ordinary step, where "Let Saturday happen" has the outline because the Square has changed. Florence's band holds W286 for as long as the photograph is on show.

2. **The band repeats the opening sentence while the child is free to act.** After "Next", and again after every drop by hand, the band says W169 once more (`02-the-square.jpg`, careless pictures 5 to 9). It no longer tells the child anything, and the only pointer to the first press is the outline on Amir's card, which is 30 pixels wide. Change: W169 is said only on the instruction page. In the step `free`, whenever no bubble is open and Florence has nothing else to say, the band holds W284. Where the code now calls `line([W.W169])` after the page, it calls `line([W.W284])`.

3. **The cart and Greta stand in the road at the hand-over.** In `26-cart.jpg` the cart is on the carriageway of the Port Road with a car close behind it and Greta beside it on the road. Change: move the cart and Greta towards the deck until all four wheels and both of Greta's feet rest on the pale paving of the near pavement, between 300 and 850 across in the picture of 1280 by 570, and nothing of them is over the grey road. If the deck's rail then hides any of the cart, move them along the pavement until the rail hides none of it. The car stays where it is.

4. **The piece that waited cannot be recognised on the cart.** It is about 60 pixels wide among the pots. Change: draw it on top of the cart at 1.5 times its present size, so that it is at least 90 pixels wide in the picture of 1280, and stand the pots and young trees beside it and not in front of it.

5. **The yellow strips stay when nothing can be dragged.** A strip on the front edge of a place means that its piece can be dragged. Change: hide every strip while a Saturday film plays, while a photograph is on show, and from the press on "Keep this Square" onwards. Show them at all other times, as now.

6. **A photograph does not say what it is.** The photographs are 85 pixels wide and have a name only for a screen reader. Change: while the pointer is on a photograph, show its name (the word already held as `W.B.sat`) under it in white letters with a thin dark edge, 14 pixels, in the same way as the name of a piece. No new word is needed.

7. **Keeping a Square in which somebody is not happy is passed over in silence.** Level 3 has a sentence for the same case. Change: when the child keeps a Square in which a neighbour is not happy, Florence adds W287 after the sentences of W182, in the same band, before "Next".

8. **The stall in place 1 hides the twins up to the chin.** Leave it. Their faces can still be read above the awning, Marta holds the card for them, and they move in front of the stall in the film.

9. **The tree beside the bench is smaller than the shared tree.** Leave it; the builder's reason is right.

10. **"Go to the photograph" is as large as "Make it my own".** Leave it. It is still and has no outline, and the outline on "Make it my own" is enough.

## Answers to `QUESTIONS.md`

1. The photographs at the top left, 78 across and 12 down: accepted.
2. The list beginning 7 pixels from the top: accepted. It was read at full size.
3. Amir's card has only its picture, because he has no owner's flag: accepted. Do not add a flag for him to the yard.
4. No sentence when a Square is kept with somebody not happy: changed, see fault 7 and W287.
5. The yellow strip under a piece that can be dragged: accepted, with fault 5.
6. The smaller tree: accepted.
7. The first outline on Amir's card: accepted, with the sentence of fault 2.
8. The neighbour who waits stands with hands in pockets and is never sad: accepted.

## New words

W284 to W287 are added to `../../WORDS-NEEDED.md`, Part I.

## For every level (added to the list; rules 1 to 23 are in the answers for levels 1 to 3)

24. When the picture shows an earlier state, such as an old photograph or an earlier year, Florence's band says so, one button returns to the child's own work with a word that names it, and no button there changes the child's work unless its word says that it will.
25. Nobody stands, and nothing is parked, on a carriageway. People, carts and stalls are on a pavement, a path or grass.
26. A sentence from an instruction page is not said again once the page has gone. While the child is free to act, the band says what can be done now.
27. A mark that means "this can be dragged" is hidden whenever dragging is not possible.

## Round 2 judged

Judged from `pictures/play-careful-1366-r2-1857` (the sheet, and pictures 22 and 27 at full size). Nothing was rendered or played.

**The proud test.** Long enough: yes. More activities or scenes: no. Proud: yes. Impressed: yes. The old photograph now explains itself, and the cart on the pavement with the bike stands on top is a good last picture.

**Point 9, the blank yellow squares on the neighbours' wish cards.** They stay, because they can be pressed, and they now show the wish. Each square becomes 44 by 44 pixels in the picture of 1280, with a yellow edge 4 pixels wide and cream paper inside, and carries the small picture of that neighbour's piece (the same picture as on the card of Florence's slip) 30 pixels wide. It stays at the place on the chest where it is now. After the card has flown to the slip the square stays, with its picture at 60 per cent, and a click still lets the neighbour say the wish again. The turning outline on Amir's square is unchanged. No word is needed.

**The builder's own additions.**
- A piece cannot be picked up while an old photograph shows: stands.
- The yellow plates on the cart are hidden while a photograph shows: stands. In `22-photograph-1.jpg` the plates are still yellow; if that picture was made after the change, the plates are not yet hidden and must be.
- The band after "Keep this Square" with wider lines and letters of 19 pixels: stands, as long as no line runs under "Next".

**One remaining change, from my own mistake.** Fault 6 took `W.B.sat` for the name of a photograph, but it is the label of the button "Let Saturday happen", and it now stands under a photograph, where it is not true. Change: show no name under a photograph until W289 is written, then show W289.

**Word needed.** W289, added to `../../WORDS-NEEDED.md`.
