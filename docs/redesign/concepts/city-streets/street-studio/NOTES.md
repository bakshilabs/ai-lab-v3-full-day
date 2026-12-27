# Street Studio: notes for builders

The creative play of City Streets (`../game/PART-2-PLAN.md`, section 8). `studio.js` is the page, `pieces.js` the things and the yellow places, `world.js` the saved street and its rules, `picture.js` the picture from above, and `words.js` every sentence with where it comes from.

- `node words-check.mjs` compares every word with its source. `node play.mjs` plays it all at 1280 by 720 and makes `pictures/` and `sheet.jpg`; `node play.mjs 1366 768` does the same into `pictures/1366/`. `node shot.mjs` makes `invite.jpg`.
- `PENDING-EDITS.md` lists what existing files must change. Until edits 1 to 3 are made the shelter and the bus stay at the middle place, whatever the child chooses; until edit 4 the delivery van never leaves.

Where the build differs from the figures on paper, and why:
- The first shelter place is at X0 + 6 and not X0 + 7, because the pavement's own lamp stands in the shelter's roof there. Free places for things begin 3.5 from the shelter's middle and not 2.5, because the shelter is that long.
- Two of the eight places on a pavement beside trees move 1.15 along, because the pavement has benches of its own there.
- On the walk, the camera rises to 5.3 and moves back while the two cross, so that waiting traffic does not hide them, and with no pavement it stays 0.1 to the side and not 1.2, so that it does not stand in the traffic. Whatever stands in the camera's way is out of sight for that moment.
- The signpost stands at the corner of the square, clear of the awnings and the notice board.
