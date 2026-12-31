# Notes on the changes that GATE.md required

Built on 31 December 2026, after the judgment in `GATE.md`. This page says what was changed and what was chosen where the judgment was silent. Where it disagrees with `NOTES.md` or `NOTES-B.md`, this page is right. The pictures are in `pictures/gate-sheet.jpg`.

## base.js: `unitFor()`

- `unitFor(camera, at, view)` gives 170 divided by P for a burst, never less than 0.7. P is also given by itself, as `pixelsAt()`.
- A pulse needs 107 divided by P, so there is a fourth argument, `{ pulse: true }`. Rule 1 for builders says to pass `unitFor(camera, at, view)` each time. For a pulse that would give a bead of 25 pixels in place of 16, so the README says to add `{ pulse: true }`.
- The upper limit follows the height of a person, `{ person: 1.5 }`. The default is the height that `GATE.md` uses as its example, and it gives 3.3. A game whose people have another height must say so, or its bursts will be too small or too large. Taking the next size of burst up is left to the builder, as `GATE.md` says.
- P is read from the camera itself, so zoom and both kinds of camera are allowed for. `view` is used only to learn what share of the page's width the picture has.

## burst.js

- `unit` on one `burst()` or `ring()` wins over the scene's own. The `radius` of a ring stays in the scene's own units, as before.
- Sparks have a mesh of their own, `sparks`, which is also given beside `mesh`. The two share one limit of 240 blocks. Fog, where a scene has it, still acts on sparks, because `GATE.md` does not speak about fog.

## wave.js

- `pulse()` already took `unit` in each call. Its tail was 0.25 units long, which `unitFor()` makes 27 pixels. It is now 0.262, which makes 28.

## sound.js

- In the large chord the fourth note enters 0.15 seconds after the third, which is 0.21 seconds after the first. All four notes end together, 1.6 seconds after the first began.
- `probe('chord l')` draws it for checking, and `demo.html` shows it among the sounds.

## toy.js

- The stated number of degrees is now the widest point that the thing really reaches. Before, a cloth that was to sway 8 degrees reached about 6, because the sway was already dying away.
- Glass and the tip of metal go from side to side as the child sees it, like cloth, and turn about the foot. The judgment gives no direction.
- A plant takes 0.1 seconds to part, as before, and then 0.45 seconds to spring back.
- The floor is worked out before the answer is drawn: the corners of the thing are followed on the screen through the whole answer. The plain answer is measured, so that a strong one stays 1.6 times as large. Where the plain numbers give less than 5 pixels the answer is enlarged, up to twice. A very small or very distant thing can therefore still move less than 5 pixels.
- A shiver of 4 pixels is always below the floor, so a machine is in fact enlarged to 5.
- The bursts of water, snow and a strongly clicked plant are sized with `unitFor()` when the camera is given. `respond()` takes `view` for that, which is needed only where the picture does not fill the page.
- Under reduced motion nothing has changed.

## lamp.js

- Only the rule of use was added, at the top of the file and in the README.

## explorer/

- The sizes in `INK` are the old ones times 1.7, rounded to one decimal place, with the cream edge.
- `rewards-demo/shots.mjs` waits 1.5 seconds longer before pictures 01 and 02. It and `play.mjs` also take `port=`, and so does `engage/shots.mjs`.

## What a person must still judge

- The large chord by ear: whether the fourth note sounds like a crown on the chord, and whether 1.6 seconds is right.
- Whether the toy answers feel right in movement, above all the rattle of metal, the tip of glass and the shiver of a machine.
- Whether sparks look right in movement.
