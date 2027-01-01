# Game 0, "Start here"

This is the five-minute introduction to Florence that section 7 of `../../PART-2-SHARED-PLAN.md` describes. It opens at `index.html` and has seven scenes in one small park. Its words come from `../explorer/WORDS-WRITTEN.md`. It keeps one flag, `startHere` in `explorer.v1`, which is `done` or `skipped`, and then goes to the address in `?then=` or to the world map.

Nothing outside this folder has been changed. The edits that connect the game are in `PENDING-EDITS.md`, and `apply-pending.mjs` makes them.

| File | What it holds |
|---|---|
| `level.js` | The seven scenes, in order |
| `park.js`, `people.js`, `alive.js` | The park, the family, and how each thing answers the pointer |
| `words.js` | The words, from `../explorer/words.js` |
| `offer.js`, `offer.css`, `offer.jpg` | The offer to a new player, `offerStartHere({ name, then })` |
| `offer-demo.html` | A stand-in for a game's page, for the checks only |

## The checks

- `node play.mjs`, with `--route=wrong`, `--size=1366x768` or `--skips`, plays the game with the mouse. Each picture folder has a `sheet.jpg`.
- `node words-check.mjs`, `node offer-check.mjs`, `node map-check.mjs` and `node toys-check.mjs` check the words, the offer with the start page's card, the sign on the map, and the toys.

## What the plan did not say, and what was done

- The plan names no button after "right" in scene 5 or after the choice in scene 6. The word "Next" is used in both places.
- Florence has no words while the clue is close, so the band holds only the buttons there.
- The plan names no music, so there is none. The sounds are the kit's own.
- On the map in chapters 2 and 3 the sign cannot be both on Robot Farm's grass and 150 pixels from its tick. It keeps the distance and stands on the pale ground just beside the farm.
- The start page is open to everyone but the games' folder needs a join code, so the card's picture is a copy in the start page's own folder.
- At midday a light without a shadow stands behind the child, so that the faces stay clear.

## Round 1 carried out

All eight changes of `PROUD-PLAN.md` are made, in its order. The game was then played whole on both routes at 1280 by 720 and at 1366 by 768, and every check passes.

- The figures that the pictures settled: the light behind the child gains 2 by midday (`NOON` in `park.js`), which leaves the orange-roofed house's wall about 1% to 2% lighter at 12:00 than at 10:30; and the children's place moved back once, as the plan allows, to `[1.25, -1.1]`.
- The two new sentences are in `words.js` here until edits 10 and 11 of `PENDING-EDITS.md` are made. Until then `../explorer/words-check.mjs` says that it does not know them.

What a design agent may still want to look at:

- In scene 6 one of Joss's feet still stands on the back edge of the left outline, and the flower bed hides the right end of the other outline.
- In the closing view at 1280 by 720 the paper lines cover part of Florence on the path. At 1366 by 768 she is clear.
- In the offer picture Gran's pose, `lean`, gives her a sad mouth, and a piece of the gate's sign shows at the right edge.

## Engagement round

Every item of section 2.0 of `../../engagement/BUILD-PLAN.md` is built. What was done, what was pictured and what a person must still judge are in `ENGAGE-NOTES.md`. The game now also has birds under the park, and its music opens out as the scenes are finished.
