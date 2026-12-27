# Greenhouse Tuner: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/1-greenhouse-tuner/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. Add `--again`, `--showme`, `--ats` or `--signs`, and `--size 1366x768` for the other laptop.
- `node mouse.mjs` plays carefully and then carelessly with the mouse only; `--size 1366x768 --careful` is the careful play at the other size.
- `node shot.mjs --out=NAME told-1 grow …` takes single pictures. `node make-words.mjs --check` compares the words with the writer's file.

## What was checked (22 December 2026)

- The sample path and the `--again` path at 1280 by 720 and at 1366 by 768, `--showme` and `--signs` at 1280 by 720, the careful and careless mouse at 1280 by 720, and the careful mouse at 1366 by 768. The last run of each found no faults. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, and that no bubble, note or slip lies over something that can be pressed.
- The mouse found and led to the repair of these: a button on the picture lost its press; the gaps between the leaves of a plant did not answer the pointer; a double press marked the words blue; Yusuf's bubble covered the care card; a note lay over Yusuf's bubble.
- The growing model and the ledger of discoveries still pass their own checks.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 1 (2 on the `--again` path) | 2 |
| Presses of "Next" | 5 | 4 |
| Decisions | 5 | at least 5 |
| Longest wait | 8 seconds by the level's own clock | 8 seconds |

The fifth "Next" is the button after the lettuce, for which no word is written (`QUESTIONS.md`, 2). The scripts print a longest wait of 20 to 37 seconds and a first action after 27 to 65 seconds. Those are the times of this machine, which draws one or two pictures a second and has to open the page first; they are not the times of a laptop. "Next" can be pressed as soon as the first page shows.

The instructions hold 50 words with Yusuf's bubble on three pages, with one thing to do on the third.

## Where words wait for "Next"

The three pages of instructions, the two care cards at the end (held), and the last screen. The growing never waits, and the way on to the lettuce is offered after the first test.

## What is still weak

- Too much light is the sign that is hardest to tell from a healthy plant when the colours are taken away. The plant is shorter and its leaves are thinner with deep teeth, but the difference must be looked for. All the other signs change the outline of the plant.
- The tomato plants are seen from the front with their leaves nearly edge-on, so that they look a little thin beside the red fruit.
- Nine pictures of tomatoes are just over the limit of the colour check (0.050 to 0.099 per cent of the picture, where 0.05 is allowed). The spots are on the soft edges of Yusuf's hands and tools against his apron, as in the pictures of the shared place that were accepted.
- When a strip is brought nearer it lies over the strips behind it and over part of the fourth plant until it is put back.
- Movement, sound and the glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The proud test, round 1

Is it long enough? Yes. Does it need more activities? No. Proud? No: the last button could not be pressed by a real mouse, purple leaves did not look purple, the care card's numbers could not be read from the rack, and the strip that comes nearer was cut off at the right. Impressed? Not yet, for the same reasons. All were repaired.

## The proud test, round 2

Is it long enough? Yes. Does it need more activities? No. Proud? Not quite: Yusuf's bubble covered the care card at the moment he pins it, two of the four healthy plants did not answer the pointer, and too much light looked like health. All were repaired.

## The proud test, round 3

- **Is the level long enough?** Yes. There are five growings on the sample path, two crops, and the child can go on trying.
- **Does it need more activities or scenes?** No. The second crop turns the first answer over, and that is the scene the level needs.
- **Are you proud of your work?** Yes, with the sign of too much light as the part I would look at first if the plants are drawn again.
- **Are you impressed by the experience a child will have?** Yes. The child turns everything up to 4, sees the plant burn, finds the balance, and then sees the same care ruin the lettuce.

## After the design agent's fifteen repairs (23 December 2026)

- All fifteen repairs of `ANSWERS.md` are in. The sample and `--again` paths were played again at both sizes, `--showme`, `--signs` and the careful and careless mouse at 1280 by 720, and the careful mouse at 1366 by 768. The last run of each found no faults.
- **The counts now:** 2 presses that only move on (2 expected), 3 presses of "Next" (4 expected, because the button after the lettuce is now a story button), and 5 decisions.
- **One figure did not come out as written:** leaves rolled to the width that was asked for could not be seen at this size, so they are about twice as wide.
- **Still weak:** too little water by one setting is faint when the colours are taken away. Eight of the nineteen pictures of the sample path are just over the limit of the colour check (at most 0.087 per cent, where 0.05 is allowed), on the soft edges of the plants and of Yusuf's tools.
- **The proud test, round 4:** long enough, yes; more activities, no; proud, yes; impressed, yes.
