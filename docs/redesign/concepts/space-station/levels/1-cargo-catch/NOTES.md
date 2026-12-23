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
7. The mouse script reads the crate's place and the right moment from the level, so it shows that a catch by the mouse is possible and not how hard it is for a child. `mouse.mjs` catches the three crates with the real mouse, one try for each, in the careful run and in the careless one.
8. `station/model-check.mjs` prints "42 passed, 0 failed".
9. The three measures can be read at both sizes, though the arm passes behind them as it carries a crate to the rack. Since 22 December 2026 every word in the figures and in the look panel is 17 pixels or more, and the marks in the two rows are larger, by a wider panel and not by shorter words. The two rows at the rack match the record, and a crate behind the solar wing shows its marks on the wing (`again-hidden`).

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Not shown, and probably no. The brief asks for about seven minutes. The level's own clock read 229 and 253 seconds at the end of the last two sample runs, with the held pages left out, and those runs were slowed by the taking of pictures. A child who reads every page may take four to five minutes. That is an estimate, because no child has played it. The harder row is there for a child who wants more, but it is a free choice.
- **Does it need more activities or scenes?** No. Catching by hand, letting Reach repeat, finding the crate that cannot be repeated and giving the rest back are four different things to do in one place, and the harder row changes the picture with the wing.
- **Am I proud of it?** Yes for the pictures, after these repairs in the round: every one of the twelve tags can now be seen, the band keeps one height, the claw rests clear of the figures while everything waits, nothing is drawn over Tomas, the claw no longer lies over the crate on the told pages, and a missed crate in the harder row waits in front of the wing's edge and not behind it.
- **Am I impressed by the experience a child will have?** Yes for what pictures can show: the claw closing on the upright handle above the turning Earth, and the pale copy of the same miss. The feel of the catch, the movement and the sounds have not been judged, because this machine draws about one picture a second.

A design agent who did not build the level has still to judge it. The length (about four minutes against the brief's seven) is left as it is on the coordinator's word, and that design agent judges it with the rest of the game.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run ended at the last step with no page errors.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps whose panel was changed | `ats-1280x720-20261222-220636` | |
| Every `?at=` name, before the panel was enlarged | `ats-1280x720-20261222-204804` | `ats-1366x768-20261222-203905` |
| The story, with one bump and a second try | `play-sample-1280x720-20261222-220749` | `play-sample-1366x768-20261222-221239` |
| Careless | `play-careless-1280x720-20261222-221800` | `play-careless-1366x768-20261222-222348` |
| Catch again, harder row | `play-again-1280x720-20261222-222943` | `play-again-1366x768-20261222-223723` |
| The mouse alone, before the panel was enlarged | `mouse-careful-1280x720-20261222-215135` | `mouse-careful-1366x768-20261222-213255` |
| The mouse alone, careless, before the panel was enlarged | `mouse-careless-1280x720-20261222-203441` | `mouse-careless-1366x768-20261222-213617` |

The sample pictures at 1280 by 720 were taken just before the figures were given a thicker dark edge; every later run has it. The other folders are earlier tests.

Counts in the sample runs: 5 presses that only move on, 5 decisions, 7 presses of "Next", and the longest time with nothing to do was under one second.

## Not checked

The smoothness of the movement, the sounds, the feel of the catch, the length with a real child, "The same crates" played to its end, and "Pause" pressed in the middle of a catch.

## Changed on 23 December 2026

The proud plan's changes to this level are listed in `../../game/NOTES.md`, "Proud plan carried out". Where the text above differs, that list holds. The play after the changes is `play-sample-1280x720-20261223-170441`, which reached the last step with no page errors.
