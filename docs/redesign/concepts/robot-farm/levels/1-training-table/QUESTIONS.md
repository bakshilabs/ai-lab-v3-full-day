# Training Table: questions for the director

Where the brief was silent, or a detail did not come out, I chose the smallest thing that keeps the brief's intent. Each choice is listed here with what I did, so that the director can keep it or change it.

## The scene

1. **The camera.** The brief puts the child at the table. I placed the camera at a child's eye height (1.3 metres) just behind the near edge of the table, looking across the book to Pip, with a field of view of 46 degrees, and stopped the camera's gentle sway so that tomatoes stay under the pointer.
2. **Pip's size.** At the brief's size Pip looked small from this camera, so Pip stands on a low stand behind the book and is drawn 1.35 times as large. Grandad Joe stands behind the crates on the right, and Nell comes and goes by the doors on the left.
3. **Narrow windows.** The scene was composed for a 1280 by 720 window. In a narrower window I widen the view (the kit's `minAspect`, set to 2.4) so that nothing is cut off, rather than cropping the sides. Everything is smaller as a result.
4. **The step pill.** The kit's step pill is hidden in this level, because the band already holds Florence and the buttons and the pill had no room that did not cover the scene.
5. **Pepper the hen.** Pepper's walk is outside the picture. I found no floor near the table that the camera can see, so she is heard but never seen. Should she be moved somewhere visible, such as a hay bale, or left out?

## The book

6. **How pages are laid out.** The brief says the book has eight pages and three headings. I show the pages as columns under the three headings, and the empty pages as a row of pockets along the near edge, so the child sees at once how many are left. A counter under the book says "N of 8 pages used".
7. **The four new pages in part two.** The old pages stay in the book and cannot be taken out (they are locked), and four new pockets slide in. The counter then says "N of 4 new pages used". This wording is not in the brief.
8. **When the belt button appears.** In part one "Start the belt" appears once three pages are filled; in part two once one new page is filled.

## Words that are not in the brief

All are placeholders, marked with a star comment in `level.js`.

9. Grandad Joe's line for the wrinkled tomato when the child hovers it.
10. The sentence on a match card when two examples were equally close (a tie), and when Pip asked Grandad Joe because nothing in the book was close.
11. The sign on the plank: "Ask Grandad Joe: N tomatoes".
12. The sentences on the match cards for each kind of tomato. I built them from the brief's own pattern ("This tomato is rotten. But the closest example in Pip's book was a ripe red one, because both are red. Pip has no example of a red tomato with mould."), so that each is always true for the book the child made.

## The result

13. **The signs panel.** The brief has signs on the crates. They were too small to read on the crates themselves, so the signs are shown together in a panel at the top right, in the place where Pip's eye window sits during the belt (the eye window is hidden then). Each line has the crate's colour.
14. **The match card.** It opens in the upper left over the barn doors, as the brief asks. It is smaller than the farm's standard card (pictures of 124 pixels instead of 168) so that it does not reach the table.
15. **Which tomatoes can be clicked after a run.** The brief's "Finished when" list says every tomato in every crate can be clicked. Every tomato therefore opens its match card, but only the ones Florence asks the child to click (those with a red ring, those on the plank, and the purple ones) sit on a yellow plate. The others have no plate, so that the crates are not a sea of yellow. The pointer still turns to a hand over them.
16. **When the four new pages arrive (step 10).** They slide in about three and a half seconds after the child opens the first match card of the purple crate, with the card still open. If no purple tomato is wrong (which cannot happen with the brief's sample book, but can with another book), they arrive on their own.
17. **Earlier tries.** Each run is kept as a small picture of the three crates at the bottom right, as a white button; clicking it shows that try again without running the belt. The buttons are white, not yellow, because they go back rather than forward. Is that right?

## Timing and counts

18. **Time to the first action** is measured from the first picture on the screen, not from the end of Grandad Joe tipping the crate, because the child can take a tomato while the crate is still tipping.
19. **The end button** answers only after 0.9 seconds, so that the second half of a double click on "Finish" does not press "Play again" or the next level's button.

## Things the shared farm could do better

20. The stage's style places every canvas inside the picture over the whole picture. The farm's match card has two canvases, which were therefore laid on top of each other until I pinned them back in `table.css`. Other levels that use `matchCard` inside the picture may have the same fault.
21. The farm has no sound for a moving belt, so the belt itself is silent.

## Repair round, 7 December

22. After the purple result a child who does not click a purple tomato was stuck, so a plain yellow button now moves on to the four new pages. The brief gives no words for it; the placeholder is "Go on to the four new pages", made like "Go on to the new crate".
23. The heading boards on the book and the name boards on the crates were too small to read. They are larger now, the three headings stand a little wider apart than the columns (each still over its own column), and "Not ripe yet" is painted on two lines.
