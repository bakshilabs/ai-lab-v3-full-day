# The joined game: the builder's notes

## What it is
`index.html` opens the game. It begins with the opening (`levels/0-opening/`), and each level runs in a frame over a home screen. The home screen shows the plain with one yellow name for each part that can be opened, white names for the parts that wait, and a tick on each finished part. The home screen is a plain stand-in for the ridge map: the ridge map waits for a design agent, and nothing here designs it.

After the closing the child goes to the map of Mars, which belongs to `docs/redesign/concepts/world/mars/`. That map shows its own missing words [MM1] and [MM3]. A child who comes back sees the shared card with Continue Creating, Replay Mission and My Discoveries.

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name> --wait=300` plays the whole game on port 9490. `--size=1366x768` is the other size, `--at=4` begins on the home screen with four parts done, and `--all` keeps every picture. A whole play takes about an hour and a half on this machine.

`base.js`, `base.css` and `play-base.mjs` are the code that levels 0 and 2 to 8 share: the band, the buttons, the bubbles, the drag surface and the play script's checks. They stand here because the builders' rules allow writing only in the level folders and in this one.

## What was checked
- One whole play from the title to the map of Mars at 1280 by 720, with no faults: `pictures/j4-sample-1280x720-…/`.
- One whole play at 1366 by 768: `pictures/jw-sample-1366x768-…/`. It went to the end. The script reported one fault, in Signal Chase: a line of the tape was under a picture for a moment, just after "Move the flag and play it again" was pressed. The play went on, and the same step passed at 1280 by 720.
- Both plays earned the Discovery Stamp, went to the map of Mars, came back, and found the three choices.
- Two real faults were found by these plays and repaired: the frame could not be pressed inside the home screen, and False Orders took its last button away.
- The pictures of both plays were sorted into `levels/<level>/pictures/final-1280x720/` and `final-1366x768/`, each with a `sheet.jpg`.
- After both plays one repair was made and checked alone at 1280 by 720: a separate fact card appeared over the three choices when the stamp had been earned. The fact stands on the back of the postcard, so the separate card no longer comes.

## What was not checked
Movement, sound, music and glow have not been judged by a person, and no child has played the game. Smoothness cannot be judged here, because this machine draws one or two pictures a second.

## What waits
- The Big Dish and the ridge map wait for a design agent.
- Eight sentences wait for the writer; they are in `NEW-WORDS.md`, and their numbers show in square brackets in the game.
- The owner has not chosen music for the chapter on Mars. The four pieces of the earlier games are used until then; `TUNES` in `game.js` names them.
- The points nobody has decided are in `QUESTIONS.md`.
- `games/ecotown/build.mjs` was not changed and the site was not built.
