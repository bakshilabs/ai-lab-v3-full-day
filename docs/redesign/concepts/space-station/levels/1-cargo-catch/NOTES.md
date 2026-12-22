# Cargo Catch: the builder's notes

## The files

`index.html` is the page and `level.css` its look. `scene.js` draws the place and holds no rule of the game. `level.js` runs the steps on its own clock, with the numbers of `../../station/cargo-model.js`. `play.mjs` plays the story (`--careless`, `--again`, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), and `shot.mjs` takes the pictures of every `?at=` name. They share `tools.mjs` (the server and the browser) and `hand.mjs` (the child's hand). The port is 9402; when another script holds it, the next free one is used.

## The "Finished when" list

1. The small crate is about 103 pixels across at 1280 by 720 and 114 at 1366 by 768, and its stripes can be read (`meet-4.5`, `meet-4.75`, `meet-5`).
2. Tomas stands about 400 pixels tall in the picture and nothing covers his face. When he cheers, his arm comes up beside his face for a moment.
3. The two marks meet as the handle stands upright: `meet-4.5`, `meet-4.75` and `meet-5` are a quarter of a second apart.
4. The pale copy of Reach's first miss lies over the second for one and a half seconds (`pale`).
5. The catch strip and the look card stay in the evidence column, and the top strip is free for the slip. A crate slides out from behind the catch strip as it enters.
6. The two ways of catching never have the turning outline. The one in use looks pressed in and has a round mark (`nine`).
7. `mouse.mjs` catches the three crates with the real mouse, one try for each, in the careful run and in the careless one.
8. `station/model-check.mjs` prints "42 passed, 0 failed".
9. The three measures can be read at both sizes, though the arm passes behind them as it carries a crate to the rack. The two rows at the rack match the record, and a crate behind the solar wing shows its marks on the wing (`again-hidden`).

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes. The script needs about five minutes without stopping to read, and a child who reads, looks and bumps a few crates needs six or seven. The harder row adds about four.
- **Does it need more activities or scenes?** No. Catching by hand, letting Reach repeat, finding the crate that cannot be repeated and giving the rest back are four different things to do in one place, and the harder row changes the picture with the wing.
- **Am I proud of it?** Yes, after these repairs in the round: every one of the twelve tags can now be seen, the band keeps one height, the claw rests clear of the figures while everything waits, nothing is drawn over Tomas, and a missed crate in the harder row waits in front of the wing's edge and not behind it.
- **Am I impressed by the experience a child will have?** Yes for what pictures can show: the claw closing on the upright handle above the turning Earth, and the pale copy of the same miss. The feel of the catch, the movement and the sounds have not been judged, because this machine draws about one picture a second.

A design agent who did not build the level has still to judge it.
