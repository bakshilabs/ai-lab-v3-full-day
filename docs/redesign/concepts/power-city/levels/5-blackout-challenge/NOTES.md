# Blackout Challenge: notes

This is Power City level 5. The child keeps the city's lights on through a stormy night from the Watch Room. The Forecaster's best guess was an easy windy night, but the real night is a storm. The child finds what is different between the guess and the real night, asks the Forecaster to guess again, decides which places wait in each part of the night, checks a stuck gauge by looking at the jars themselves, and brings the city back at first light. Florence is never wrong. The mistakes belong to the Forecaster's old guess and to the gauge that lightning makes stick. All the words are placeholders taken from the brief.

## Files

- `index.html` plays the whole level on its own.
- `level.js` holds the steps of the level. `scene.js` builds the Watch Room, the people and the short cuts on top of the shared city in `../../city/`. `night.js` holds the night's sums.
- `play.mjs` plays the level with real mouse moves and makes the contact sheets.

## How to run the checks

Run each from this folder, with `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs` followed by one of these:

- nothing: the sample path, a first try and a second try (pictures in `pictures/play/`, contact sheet `pictures/play/sheet.jpg`);
- `--careless`: a careless child who clicks twice, changes its mind and clicks wrong jars (`pictures/careless/`);
- `--sizes`: the main steps at 1280 by 680 and 1024 by 768 (`pictures/sizes/`);
- `--toys`: points at and clicks every thing that is not a button and counts the sounds (`pictures/toys/`);
- `--test`: two quick pictures of the east and west windows.

The script starts and stops its own server on port 8836.

## Joining the game

The level reads and writes the record `powercity.v1` in local storage. It reads `colour` (mint if missing) and `demand.fit` (close if missing), writes `night`, and adds 5 to `done`. It exposes `window.pc` and sends the messages `{powerCity: 'end' | 'next', part, level}`. It honours `?next=`.

## What was checked (7 December 2026, on the Mac)

- **Sample path:** no page errors, and every fit check passed: no ring, name or tag runs under the band, the wall strip, the ribbon or the edge. The counts were 9 presses that only move the story on (over two tries; one try has the brief's 6), 28 real decisions, a longest wait of 13.5 seconds and a first action at 4.7 seconds. The first try takes 111 seconds of script time with no reading time.
- **Careless path:** it finishes with no page errors. A child who clicks wrong jars is told to look again, and a child who never asks places to wait runs out of jars, sees the homes go dark and the hospital on its battery, and can still finish.
- **Sizes:** every fit check passed at 1280 by 680 and at 1024 by 768.
- **Toys:** the clock, the gauge, the wall, the ribbon, Florence, the chip, the placeholder label, the Jar Hall, Amara, the turbines and the sky in the west all make a sound when clicked. After that run I made the east sky answer a click higher in the picture as well, and hid the wait ribbons while the camera steps back to show the Forecaster. The sample path was played again after both changes with no errors, but the toys check was not run again.
- I looked at the pictures for every step at full size during the work, and after the last changes at the west window with Amara, the pale guess in the east window, the camera stepping back to the Forecaster, the Forecaster printing, and the cut to Nurse Bao.
- Sound cannot be heard here. The checks only count that a sound was asked for.

## How long a careful play takes

About 6 minutes for the first try for a child who reads Florence's sentences, and about 3 more for a second try, because the parts run faster on a second try. That is close to the brief's 11 minutes only if the child tries again.

## The proud test

1. **Is it long enough?** Nearly. A careful first try is about 6 minutes, and with the second try it is about 9. The brief asks for about 11.
2. **Does it need more activities or scenes?** No. It has six kinds of action: asking the people at each place, finding the differences between the guess and the real night, asking the Forecaster again, deciding what waits, checking the jars against the gauge, and bringing the city back. Adding more would go beyond the brief.
3. **Am I proud of it?** Mostly yes. The night reads well: the city is warm and lit at the start, the storm and the stopped turbines are clear, the dark part looks dark with the hospital glowing amber, and the jars close-up is a good moment of checking a machine with your own eyes. I am not proud of the view where the camera steps back to show the Forecaster. It is mostly floor and window frame, and the Forecaster is a large box whose face cannot be seen.
4. **Am I impressed by the experience?** In most steps, yes. The pale guess over the real city is subtle, and a child may need Florence's sentence to see what to look for.

## Rounds of rework

I made three rounds of rework inside the brief.

1. The first round repaired the layout: an empty bar across the top, the placeholder label over the ribbon, a squeezed guess switch, a result band that overflowed, and the ribbon running under the title at 1024 wide.
2. The second round repaired the composition: the east view that hid the Big Wheel and the depot, rings and names that overlapped, the family cut with a lamp and window bars across faces, the Nurse Bao cut hidden behind a block of homes, Tilly hidden by a lamp post and in shadow, and dark parts that did not look dark.
3. The third round made the Forecaster visible by stepping the camera back, placed the stadium's ring clear of the Jar Hall, made the east sky answer a click, and hid the wait ribbons that floated over the floor in the stepped-back view.

## What is still weak

- The stepped-back view of the Forecaster, as above. I tried tilting it up to show more of the city and the Forecaster's lamp, but the run to check it was not approved on the Mac, so I put the checked camera back.
- The pale guess is faint over the lit city.
- In the west window Amara is large and close at the left edge.
- Clicking the stadium building before its ring appears makes no sound.
- The longest wait is 13.5 seconds at the start of the night, because of the brief's own timings.
