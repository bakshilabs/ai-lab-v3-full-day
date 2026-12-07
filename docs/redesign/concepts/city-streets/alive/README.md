# Everything a child sees responds

This folder makes every thing in a City Streets scene answer the mouse with a small movement and a quiet sound, so that nothing the child points at feels broken. It follows `../ALIVE-PLAN.md`; the choices the plan left open are in `QUESTIONS.md`.

The module knows nothing about City Streets, so Sky Routes and later games can use it as it is.

## The files

- `alive.js` is the heart. It finds the tagged things in the scene on show, decides who owns the pointer, keeps to the limits, and starts and ends reactions.
- `kinds.js` is the one table of the kinds: for each kind, its hover movement, its click movement, its extra piece and its sound.
- `moves.js` holds the movements and the small extra pieces (the glint, the leaves, the bird, the ripple and the flash).
- `sounds.js` holds the sounds, made from the kit's one recorded note and from tones that the browser makes, and their limits.
- `dom.js` and `alive.css` handle the things of the page: the signs over the picture, the panels in the band, and Florence.
- `district-things.js` tags the shared district in one call, and gives `looseThing` for a part's own props that are built as loose blocks.
- `scan.mjs` is the proof (see below).

## How a part uses it

1. Tag each thing once, in the function that builds it: `tag(group, 'car', { voice: 'van' })`. The kinds are listed in `kinds.js`. The options are `when` (a function that says whether the thing may react now), `size` (`'child'` or `'grown'`), `voice`, `turns` (the part of a turbine that spins), `amp` (how large its movements are), `hang` (it swings from its top) and `cone`.
2. A thing built as loose blocks gets an empty tagged group with a box: `looseThing(parent, { kind: 'bell', x, z, w, d, y0, y1 })`.
3. Straight after `buildDistrict(...)`, call `aliveDistrict(town)`. A part that builds its town again calls `settle()` before `town.dispose()` and `aliveDistrict(town)` after the new town is built.
4. A page element that should answer as a panel gets the attribute `data-alive="panel"`.
5. A part whose own handling must own the pointer in places (for example a drag) calls `claim((x, y) => ...)`.

The module never stops or changes an event, never writes to the record, never changes a shared material and never moves a thing's own position: every reaction moves an extra wrapper group that is put back exactly as it was.

## Switches

- `?alive=off` turns the whole module off.
- `?alive=scan` keeps a record for `scan.mjs` at `window.aliveScan`.

## The proof

Run `node scan.mjs <part>` in this folder, where the part is `opening` (the default), `closing`, `traffic-detective`, `build-the-network`, `redesign-the-street`, `shuttle-test`, `morning-rush`, `journey` or `game`; names of scenes after the part scan only those scenes, and `SAMPLE=1` takes only the sample pictures. It serves `docs/redesign` on port 8823 and uses the pre-installed Playwright Chromium. For each scene of the part it moves the mouse to every toy on show and clicks it, checks a grid of points over the picture and the band for an owner, checks that nothing in the game changed and that the page's words are the same with the module off, saves a picture of the most special toy just after a click, and reports page errors. It writes `pictures/<part>-scan.json` and a contact sheet of the largest thing of each kind at rest, on hover and held at the largest movement of its click: `pictures/sample/sheet.jpg` for the opening and `pictures/<part>/sheet.jpg` for the others.

Sound and smooth movement cannot be judged in this container, which draws in software and has no speakers. The scan only shows that each sound was asked for.

In the scan's record, a toy that is "outside" is not in the picture at all (behind the camera or beyond the frame), and a toy that is "covered" is in the picture but has no pixel of its own, because nearer things stand in front of it; neither is a fault, since the child cannot point at either. A thing that walks or drives can leave the pixel while the software renderer draws one frame, so the scan finds such a thing again and tries its hover once more before it counts a miss. `aliveScan.hitsAt(x, y)` lists the boxes under a pixel, nearest first, which shows why a thing cannot be reached.
