# Smart Port: the shared place (`port/`)

This folder is the one port that every level of Smart Port is built in (DIRECTION.md section 4 and section 14). It was built on 14 December 2026 by the builder of the port, from DIRECTION.md, BUILDER-RULES.md and the level briefs. No level is built yet. Nothing here was published, committed or pushed.

## What each file gives a level

- `layout.js` is the plot as plain data: the grid of squares (6 units each, 18 columns by 10 rows, north is minus z), every landmark's place, the three berths, the six crane places, the three pads, the turntable, the line of the message tube, the tide (`tideY(hour)`: high until 10:00, low at 14:00, high again by 21:00), the sizes of a box and of the four ships, and the far things on the horizon.
- `sky.js` gives the sky, the sun, the moon, the clouds, the haze and the fog for any time of the hour (`portLook`, `buildSky`, `lightScene`). The keys run from 06:00 to 21:00, with the sea fog at 16:00 and the sunset at 17:30.
- `port.js` builds the port (`portScene`, `portCamera`, `buildPort`). The options are the hour, the child's house flag, the place the camera is near, the lorries in the line, how full the yard is, puddles, cloud shadows, where the three cranes stand, the Port Board's rows and the low water. It returns every landmark a level needs to move or read, with `setTide`, `setNight`, `setClock` and `setFlag`.
- `boxes.js` gives the boxes (with their numbers, house flags, inside pictures, stamps, frost and fridges), the slips, the four ships, the hospital boat, the water bus, the lorries, the straddle carrier and the wagon.
- `agents.js` gives the five agents, Atlas, Beacon, Lofty, Tally and Rumble, each with a screen face, a signal flag that can go up, the house flag on its sides, and its own parts (Atlas's nine arms and lamp, Beacon's lamp, Lofty's arms, Rumble's barrier pole). It also gives the wooden job tags.
- `tube.js` gives the message tube with its stations and canisters, the spyglass (a circle on the page with its own small picture) and the hand-off card.
- `folk.js` gives the people (Marla, Finn, Jonah, Priya, Asha, Bo and Tam), the animals (Anchor the cat, Salty the seal, the gulls with Chip, the crab, the fish and the cormorant) and small props (lantern, oil can, flask, spyglass, basket, mug).
- `mats.js` gives the materials and the textures, copied from Robot Farm's and given the port's own textures.
- `sim.js` holds every level's rules as plain functions with no picture, so that each result a brief asks for can be proved. `sim-check.mjs` proves them.
- `record.js` reads and writes the record `smartport.v1` (DIRECTION.md section 9), with the ready-made values each brief gives.
- `discoveries.js` is the ledger of the fifteen discoveries for the shared discovery module.
- `alive.js` makes everything the child sees answer the mouse (DIRECTION.md section 11). `port-sound.js` makes the port's sounds and its ambience (section 10).
- `click.js` and `click.css` mark what can be pressed, give the turning outline to the one next press, carry the `instructOff` rule, and give everything that only tells its plain look. They follow Robot Farm's files of the same names.
- `demo.html`, `demo.js` and `shoot.mjs` make the seven postcards.

## The proof of the results (BUILDER-RULES.md section 10, duty 1)

`node port/sim-check.mjs`, run by plain Node, ended on 14 December 2026 with "46 results came out and 0 did not." The full output is in `port/pictures/sim-check-output.txt`. In short:

- The opening: six results, including a search of every choice in every three-second slot and 20,000 random click lists, none of which moves more than 4 boxes.
- Agent Jobs: eight results, including 200,000 random teams.
- Container Sort: seven results.
- Crane Scheduler: seven results, including 4,000 plans of the first three hours, none of which finishes Northern Star before 14:00.
- Hand-off Debugger: ten results, one for each switch and for the combinations the brief names.
- Port Rush: eight results. Every one of the 2,700 possible evenings (every combination of the six switches and the answers) gives a result whose figures agree with each other, and the brief's sentences for 25, 24 and 20 boxes moved carry the result's own figures.

## The words that are still empty in the ledger (BUILDER-RULES.md section 10, duty 4)

The discovery module warns in the console about each empty word. These are the empty words, each with the sentence number in `../WORDS-NEEDED.md` that will fill it. No other warning should show. The game must not be offered for release while any of them is empty.

- `jobs.inspect`: its `why` (sentence 9) and its `clue` (sentence 10).
- `jobs.compare`: its `clue` (sentence 11).
- `jobs.boundary`: its `clue` (sentence 12).
- `sort.inspect`, `sort.test` and `sort.correct`: their `clue`s (sentences 14, 15 and 16).
- `cranes.inspect` and `cranes.compare`: their `clue`s (sentences 18 and 19).
- `cranes.bottleneck`: its `why` (sentence 17) and its `clue` (sentence 20).
- `handoff.trace`, `handoff.test` and `handoff.repair`: their `clue`s (sentences 22, 23 and 24 as numbered in the ledger's comments).
- `rush.inspect` and `rush.compare`: their `clue`s (sentences 28 and 29).
- `rush.coordinate`: its `why` (sentence 27) and its `clue` (sentence 30).
- The card's `title` (sentence 32).

## The postcards

Run `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node port/shoot.mjs --out=NAME` (and `--size=1366x768` for the larger laptop screen). It serves the folder on port 8910, renders the seven postcards one after another, writes them to `port/pictures/NAME/`, measures the people and agents against the sizes the briefs ask for (`measures.json`) and makes a contact sheet (`sheet.jpg`). A name or names after the options renders only those postcards. Every run on the MacBook drew 60 pictures a second with no errors in the page.

The finished set is `port/pictures/final/` at 1280 by 720 and `port/pictures/size1366/` at 1366 by 768. The other folders are the earlier rounds, kept as a record: `round1`, `round2` and `round3` hold the fog and night postcards as they were reworked, and `all1`, `all2` and `all3` hold the other postcards' rounds.

## What a level must still do with the toys and sounds

`alive.js`, `port-sound.js` and `click.js` pass the syntax check but are not yet loaded by any page, because no level exists. The demonstration page does not load them. The first level built should check in its own pictures and play that every kind of thing answers as DIRECTION.md section 11 says.
