# Edits to existing files that the Street Studio waits for

Each edit gives the file, the exact old text and the exact new text. The form is that of `../../explorer/PENDING-EDITS.md`. `test-server.mjs` in this folder makes edits 1 to 4 in memory while the studio is tested, and leaves out each one whose new text is already in the file, so the files themselves are unchanged.

Edits 1 to 3 are the `stopX` option of section 5.2 of `../game/PART-2-PLAN.md`, which builder B owns. If builder B has already written that option, leave these out. Edit 4 is small and new: `makeSim()` leaves the delivery van standing for ever, which suits a run of half a minute, but in the studio the traffic never stops, so the lane behind the van would stand still for the whole visit. Without the option nothing changes for Redesign the Street.

## Edit 1: `docs/redesign/concepts/city-streets/redesign-the-street/street.js`

The shelter stands at `stopX`.

Old:

~~~js
const s = tag(G(p, 13, TOP.walking, side * 2.55), 'furniture');
~~~

New:

~~~js
const s = tag(G(p, o.stopX === undefined ? 13 : o.stopX - X0, TOP.walking, side * 2.55), 'furniture');
~~~

## Edit 2: `docs/redesign/concepts/city-streets/redesign-the-street/street.js`

The bus stops at `stopX`.

Old:

~~~js
stopAt: r.busStop ? at(dir, X0 + 13 - dir * 1.2) : null
~~~

New:

~~~js
stopAt: r.busStop ? at(dir, (o.stopX ?? X0 + 13) - dir * 1.2) : null
~~~

## Edit 3: `docs/redesign/concepts/city-streets/redesign-the-street/street.js`

The place where people wait and the friend gets off.

Old:

~~~js
sim.stop = { x: X0 + 13, z:
~~~

New:

~~~js
sim.stop = { x: o.stopX ?? X0 + 13, z:
~~~

## Edit 4: `docs/redesign/concepts/city-streets/redesign-the-street/street.js`

`vanWait` is how many seconds the delivery van that holds up a lane stays there.

Old:

~~~js
stopAt: at(vanLane.dir, X0 + 26), wait: Infinity, blocks: true
~~~

New:

~~~js
stopAt: at(vanLane.dir, X0 + 26), wait: o.vanWait ?? Infinity, blocks: true
~~~

## Edit 5: `games/ecotown/build.mjs`

The built site copies the studio. Its scripts for checking stay behind, because they end in `.mjs`, and its picture for the invitation goes along. If section 10's `game/rewards/invite.jpg` is used instead (see below), the second new line is not needed.

Old:

~~~js
'redesign-the-street', 'shuttle-test', 'morning-rush']) want.push(...dirFiles(`concepts/city-streets/${d}`, play));
~~~

New:

~~~js
'redesign-the-street', 'shuttle-test', 'morning-rush', 'street-studio']) want.push(...dirFiles(`concepts/city-streets/${d}`, play));
  want.push('concepts/city-streets/street-studio/invite.jpg'); // the picture on the invitation to the Street Studio
~~~

The studio also uses `concepts/explorer/`, which the built site must copy as well. That edit belongs to the shared parts.

## Edit 6: `docs/redesign/concepts/city-streets/game/game.js`

The studio has no music of its own, because the plan names no piece for it. This line gives it the piece of Redesign the Street, which is the same street. It is a proposal: the design agent decides the piece.

Old:

~~~js
  'morning-rush': { piece: 'summer-park', vol: 0.16 },
~~~

New:

~~~js
  'street-studio': { piece: 'summer-sunday', vol: 0.16 },           // the same street as Redesign the Street
  'morning-rush': { piece: 'summer-park', vol: 0.16 },
~~~

# What builder E joins in the game page (no exact lines, because section 9 rewrites that code)

- Opening: `../street-studio/index.html`, with `?fresh=1` after `askReplaceWorld()` gave true. The page answers `{ cityStreets: 'left', part: 'street-studio' }` when the child leaves.
- The two pictures for `askReplaceWorld()`: `import { worldPicture } from '../street-studio/picture.js'`; `worldPicture(saved)` is the saved street and `worldPicture()` the street a new start would give.
- The studio reads `citystreets.v1` (`street` and, once builder B's part writes it, `streetMore`) and writes only `citystreets.creative.v1`.
- When `game/rewards/invite.jpg` exists, change `picture: 'invite.jpg'` in `studio.js` to that picture. `node shot.mjs <file>` makes it, 800 by 450.
