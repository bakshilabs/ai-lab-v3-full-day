# Street Studio: notes for builders

The creative play of City Streets (`../game/PART-2-PLAN.md`, section 8). `studio.js` is the page, `pieces.js` the things and the yellow places, `world.js` the saved street and its rules, `picture.js` the picture from above, and `words.js` every sentence with where it comes from.

- `node words-check.mjs` compares every word with its source. `node play.mjs` plays it all at 1280 by 720 and makes `pictures/` and `sheet.jpg`; `node play.mjs 1366 768` does the same into `pictures/1366/`. `node shot.mjs` makes `invite.jpg`.
- `PENDING-EDITS.md` lists what existing files must change. Until edits 1 to 3 are made the shelter and the bus stay at the middle place, whatever the child chooses; until edit 4 the delivery van never leaves.

Where the build differs from the figures on paper, and why:
- The first shelter place is at X0 + 6 and not X0 + 7, because the pavement's own lamp stands in the shelter's roof there. Free places for things begin 3.5 from the shelter's middle and not 2.5, because the shelter is that long.
- Two of the eight places on a pavement beside trees move 1.15 along, because the pavement has benches of its own there.
- On the walk, the camera on a pavement stands 1.2 from the walkers and is turned towards the street. With no pavement it stands 5.5 out over the street and 3.3 high, above every vehicle, and looks across at the two. While they cross it rises to 5.3, so that waiting traffic does not hide them. Whatever stands in the camera's way is out of sight for that moment.
- The signpost stands at the corner of the square, clear of the awnings and the notice board.

## Round 1 carried out

The changes of `PROUD-PLAN.md`, in its order, with its figures unchanged.

1. `walkView` is the plan's function. The test pictures are in `pictures/` and `sheet.jpg`:
   - By the shelter, waiting, the crossing, the far side, and both pictures of the street with no pavement come out as the plan asks when no bus stands in between. At the start of the street with no pavement a passing bus can hide the two children until it has gone by.
   - `walk-pavement` fails at the moment the plan names (`p.x > -36`). The two children are past the shelter there, but the camera is not: it looks through the end of the shelter, so the children are behind its glass or the friend is hidden, depending on the frame, and the wall and a bus at the stop fill most of the picture. `walk-pavement-past-the-shelter` (`p.x > -30`) was added to show the same pavement with the camera clear of the shelter.
   - The mixed street, which the reviewer had not tried. Both of the plan's rules were tried in test pictures for the side with no pavement. With the pavement rule (1.2) the wall fills half the picture and the friend is hidden for the whole of that side. With the rule for no pavement (5.5) both children can be seen, so that rule was kept and the function is as the plan wrote it. The camera passed through no vehicle, but the roof of a bus waiting at the crossing can hide the children's legs. Two more things remain: as the children leave the crossing, the tree beside it hides them for about a second, and in the middle of the crossing the camera turns quickly, in about half a second, because the two sides look in different directions.
2. The open tab is dark with white words, and the chosen tool has a thick dark frame and sits pressed in.
3. Edit 6 of `PENDING-EDITS.md` says that Summer Sunday is decided.
4. The play and both sheets were made again. Every check passed at 1280 by 720 and at 1366 by 768. `node shot.mjs` still gives exactly the same `invite.jpg`.
