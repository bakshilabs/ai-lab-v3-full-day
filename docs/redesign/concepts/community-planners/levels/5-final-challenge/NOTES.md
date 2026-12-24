# Level 5, the final challenge: notes from the builder

Five neighbours have a wish for the Square and there are four places. The child hears wishes, puts pieces in the places by hand or asks Florence for a plan, watches a Saturday, changes the Square as often as wanted, and keeps it. Greta then comes with the cart and the piece that waits, and the child goes on to the dream neighbourhood or to the photograph.

**Files.** `model.js` holds what a Saturday does, `square.js` draws the Square and the film, `outside.js` draws the hand-over in the street, `level.js` runs the steps, `words.js` holds the sentences.

**Which button carries the turning outline**, one at a time:

- "Next" on an instruction page, and on the sentence after the Square is kept.
- Amir's card, until a neighbour has been clicked or a piece placed.
- "Ask Florence", whenever the wishes on the slip have changed since she was last asked.
- "Let Saturday happen", whenever there is a piece in the Square and it has changed since the last Saturday.
- "Keep this Square", when nothing has changed since a Saturday in which nobody was unhappy.
- "Make it my own" at the hand-over.
- Nothing while a plan or an old photograph is on show, because using it is the child's choice, and nothing on "Pause". After "Use this old Square" the outline is on "Let Saturday happen", because the Square has changed.

**Hand-over to the game.** The level sends `{ planners: 'end', part: 'square', ... }` when the child leaves, writes `square` in the record, and step 5 as finished. `rewards.done` becomes true, `rewards.postcard` is a copy of the record, and `rewards.stamp` is true when three quarters of the discoveries have been made.

**Counts from the careful play.** Twenty-two decisions, two presses that only move on, and never more than twelve seconds without something to do. The careless play made twelve decisions.

**The proud test, as far as a builder can answer it.** Long enough: yes, a careful child sees three Saturdays. More activities or scenes: no, the Saturdays differ with each arrangement. Proud: yes. Impressed: yes for the Saturdays and for the clash of the stall and the play corner. Movement and sound have not been judged on a fast machine. These answers are a first filter only.

**Checks.** `play.mjs` (careful), `play.mjs --careless`, `play.mjs --own` and `mouse.mjs`, each with `--size`. This machine drew few pictures a second, so the film was paused where the page allowed it.

## Round 2 carried out

The changes of `ANSWERS.md`, each as written:

1. An old photograph shows two buttons of the same size, "Keep my plan" and "Use this old Square", with no outline. The second puts that Square in the places and starts no Saturday. Florence says W286 while the photograph is on show. Nothing else changes the child's own Square there: a piece in the photograph cannot be picked up, and clicking a neighbour goes back to the child's own Square first.
2. W169 is said only on the instruction page. In the free step the band says W284.
3. The cart and Greta stand on the pale paving of the near pavement, between about 520 and 830 across, and Greta walks in along the pavement. The deck rail hides nothing of them.
4. The piece on the cart is half as large again and stands clear of the young tree and the seed boxes. The bikes are about 160 pixels wide, the stall about 190.
5. The yellow strips are hidden while a Saturday plays, while a photograph is on show, and from "Keep this Square" onwards. After rule 27 the yellow plates under the pieces on the cart are hidden with them while a photograph is on show, because nothing can be picked up then.
6. A name stands under a photograph while the pointer is on it (changed after round 2 was judged, see below).
7. W287 follows the sentences of W182 when a neighbour was not happy, in the form for that neighbour, or in the form for the twins and Halima together. Three sentences need the whole width of the band beside "Next" and letters of 19 pixels, so the band is set that way in this one step.

Left as the answers say: the stall that hides the twins to the chin, the smaller tree, the two hand-over buttons and the place of the list.

## Round 2 judged carried out

1. The squares on the neighbours' wish cards are 44 by 44 with a yellow edge of 4 pixels and cream paper inside, and carry the picture of that neighbour's piece, 30 pixels wide. When the card has flown to the slip the picture is at 60 per cent, and a click still lets the neighbour say the wish again. The turning outline on Amir's square grew with it, so that it still runs round the outside.
2. The name under a photograph is now "See an earlier Saturday" (W297, `B.photoName`; the designer called it W289). Under the first photograph it begins a little to the right, so that it does not run under the map button. The label that a screen reader gives for a photograph is the same.
3. The yellow plates on the cart are hidden while a photograph shows. The picture `22-photograph-1.jpg` of the earlier 1366 play was made before that change. `mouse.mjs` now checks it.

## The proud plan of the joined game (24 December 2026)

The list of what happened is in letters of 15 pixels with 19 pixels between lines. With the longest sentence for each neighbour it ends 314 down, just above Tovi's cap.
