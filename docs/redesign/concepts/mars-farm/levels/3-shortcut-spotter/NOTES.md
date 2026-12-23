# Shortcut Spotter: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/3-shortcut-spotter/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--again` hangs one small tag and comes back for the rest, `--showme` uses "Show me", and `--fast` plays the second case. Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `cd ../shared && node shot.mjs 3-shortcut-spotter NAME …` takes single pictures, and `node words.mjs 3-shortcut-spotter --check` compares the words with the writer's file.
- The scripts draw the page smaller between two pictures, so that a play ends in ten minutes on this machine. Every picture itself is taken at full size.

## What was checked (23 December 2026)

(being run)

Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 1 | 1 |
| Decisions | 7 | at least 5 |
| Presses of "Next" | 3 | 4 |

"Next" is counted only where it is the way on; the story button stands in the band from the first tag and is counted as a press that moves on. The scripts also print a longest wait and the time before the first action; those are the times of this slow machine, which has to open the page first, and not the times of a laptop.

## Where words wait for "Next"

The words wait at the three pages of instructions, the way on after the first tag, and the last screen.

## What is still weak

- It is the fullest picture of the game: the logbook, the tags, the rack, the pot, the bin and the tank are all there at the same time. Nothing lies over anything that can be pressed, but there is little empty space.
- The room is dusky, so the plants look grey-green beside those of the other levels.
- The second case has fewer things to click, because five sentences are missing (`../../game/NEW-WORDS.md`).

## The proud test, round 1

- **Is the level long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Are you proud of your work?** Nearly. The search works and every sentence is true, but the picture is crowded, and that belongs to the arrangement in the brief.
- **Are you impressed by the experience a child will have?** Yes when the large tag is hung on the card. The search before it asks for patience.
