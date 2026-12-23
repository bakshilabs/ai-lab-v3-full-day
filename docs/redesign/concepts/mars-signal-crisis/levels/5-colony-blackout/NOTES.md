# Colony Blackout: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9486. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the sample path (a failed night, then a night with a tick), the careless route (levers thrown about by night) and the pointer check: every notch, every service, both clipboards, and 16 living things.
- The later play (three failed nights until the button appears, then the second night) is played with its result in the log of the pictures folder `pictures/again2-…`.
- Levers work by drag and by click. The pointer check was done at both sizes, and one set of pictures was made without colour.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`.

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
2 presses only to move on with the last button, 5 presses of "Next", 10 decisions. The night takes 60 seconds, and 10 seconds is the longest time without anything new.

## Finished when
1. Yes. The windows go dark, people stand in blankets, and the emergency lamp stays lit.
2. Yes. Both beads are one white bead.
3. Yes. All three are made from one result.
4. Yes, played: the third clip is refused with a sentence.
5. Yes. The sheet stands over the window. It leaves the wall and Noor free.
6. Yes. `ridge/model-check.mjs` passes.

## Weak points and places where words wait
- [W5.21] and [W5.22] wait for the writer. The first page's band shows only the number.
- The window is full of small things, and what happens at one place is about 100 pixels wide. The service's picture rings its place to help.
- The two buttons after a tick stand over the lower part of the checking tray.

## The proud test, round 1
- Is the level long enough? Yes. One night takes a minute, and a child plays two or more.
- Does it need more activities or scenes? No.
- Are you proud of it? Yes for the choice between stopping, checking and trusting, which is the heart of the game.
- Are you impressed by the experience? Partly. The night is calm to look at, and the beads are small.
