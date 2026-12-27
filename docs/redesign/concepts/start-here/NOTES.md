# Game 0, "Start here"

This is the five-minute introduction to Florence that section 7 of `../../PART-2-SHARED-PLAN.md` describes. It opens at `index.html` and has seven scenes in one small park. Its words come from `../explorer/WORDS-WRITTEN.md`. It keeps one flag, `startHere` in `explorer.v1`, which is `done` or `skipped`, and then goes to the address in `?then=` or to the world map.

Nothing outside this folder has been changed. The edits that connect the game are in `PENDING-EDITS.md`, and `apply-pending.mjs` makes them.

| File | What it holds |
|---|---|
| `level.js` | The seven scenes, in order |
| `park.js`, `people.js`, `alive.js` | The park, the family, and how each thing answers the pointer |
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
